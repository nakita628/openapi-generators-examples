import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AnswerRequestSchema,
  AnswerResponseSchema,
  AnswerStreamChunkSchema,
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

export const answerHandler = new Hono().post(
  '/answer',
  describeRoute({
    operationId: 'answer',
    summary: 'Answer',
    description:
      'Performs a search based on the query and generates either a direct answer or a detailed summary with citations, depending on the query type.',
    responses: {
      '200': {
        description: 'OK',
        headers: {
          'x-request-id': { $ref: '#/components/headers/XRequestId' },
          'x-exa-queued': { $ref: '#/components/headers/XExaQueued' },
          'x-exa-queue-ms': { $ref: '#/components/headers/XExaQueueMs' },
        },
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AnswerResponseSchema)) },
          'text/event-stream': { schema: resolver(toStandardSchemaV1(AnswerStreamChunkSchema)) },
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
  validator('json', toStandardSchemaV1(AnswerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
