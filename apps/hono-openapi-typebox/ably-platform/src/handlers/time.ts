import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorResponse } from '../components'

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

export const timeHandler = new Hono().get(
  '/time',
  describeRoute({
    security: [],
    summary: 'Get the service time',
    operationId: 'getTime',
    description: 'This returns the service time in milliseconds since the epoch.',
    tags: ['Stats'],
    responses: {
      '2XX': {
        description: 'OK',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))) },
          'application/x-msgpack': {
            schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
          },
          'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
        },
      },
      default: ErrorResponse,
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        format: Type.Optional(
          Type.Union([
            Type.Literal('json'),
            Type.Literal('jsonp'),
            Type.Literal('msgpack'),
            Type.Literal('html'),
          ]),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ably-version': Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
