import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  NotificationSeveritySchema,
  GetTopicsResponseSchema,
  ErrorResponseResponse,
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

export const topicsHandler = new Hono().get(
  '/topics',
  describeRoute({
    operationId: 'GetTopics',
    description: 'List notification topics that the user has received notifications on.',
    responses: {
      '200': {
        description: 'The list of topics.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(GetTopicsResponseSchema)) },
        },
      },
      default: ErrorResponseResponse,
    },
    security: [{}, { JWT: [] }],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        search: Type.Optional(Type.String()),
        read: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        saved: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        createdAfter: Type.Optional(Type.String()),
        minimumSeverity: Type.Optional(NotificationSeveritySchema),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
