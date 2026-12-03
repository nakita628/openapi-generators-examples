import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorSchema,
  AuthorizationErrorSchema,
  VeteranStatusConfirmationSchema,
  VeteranStatusRequestSchema,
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

export const statusHandler = new Hono().post(
  '/status',
  describeRoute({
    operationId: 'getVeteranStatus',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(VeteranStatusConfirmationSchema)),
          },
        },
        description: 'Confirmation status successfully retrieved',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'Bad request - invalid or missing query parameters',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationErrorSchema)) },
        },
        description: 'Missing API token',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AuthorizationErrorSchema)) },
        },
        description: 'Invalid API token',
      },
      '503': { description: 'We encountered a temporary error. Check back in the future.' },
    },
    security: [{ apikey: [] }],
    summary: "Get confirmation about an individual's Veteran status according to the VA",
    tags: ['veteran_confirmation_status'],
  }),
  validator('json', toStandardSchemaV1(VeteranStatusRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
