import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FindSimilarRequestSchema,
  FindSimilarResponseSchema,
  BadRequestResponseResponse,
  UnauthorizedResponseResponse,
  ForbiddenResponseResponse,
  TooManyRequestsResponseResponse,
  InternalServerErrorResponseResponse,
  ServiceUnavailableResponseResponse,
  PaymentRequiredResponseResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const findSimilarHandler = new Hono().post(
  '/findSimilar',
  describeRoute({
    operationId: 'findSimilar',
    summary: 'Find similar links',
    description:
      'Find links similar to the provided URL and optionally retrieve their contents. Deprecated: prefer `/search` with a query describing the source.',
    deprecated: true,
    responses: {
      '200': {
        description: 'OK',
        headers: {
          'x-request-id': { $ref: '#/components/headers/XRequestId' },
          Deprecation: {
            description: 'Signals that this operation is deprecated.',
            schema: { type: 'string' },
          },
          'x-exa-queued': { $ref: '#/components/headers/XExaQueued' },
          'x-exa-queue-ms': { $ref: '#/components/headers/XExaQueueMs' },
        },
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FindSimilarResponseSchema)) },
        },
      },
      '400': BadRequestResponseResponse,
      '401': UnauthorizedResponseResponse,
      '402': PaymentRequiredResponseResponse,
      '403': ForbiddenResponseResponse,
      '429': TooManyRequestsResponseResponse,
      '500': InternalServerErrorResponseResponse,
      '503': ServiceUnavailableResponseResponse,
    },
  }),
  validator('json', toStandardSchemaV1(FindSimilarRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
