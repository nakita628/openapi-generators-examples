import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const batchHandler = new Hono().post(
  '/batch',
  describeRoute({
    operationId: 'batch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  responses: Type.Array(
                    Type.Object({
                      body: Type.Optional(Type.Record(Type.String(), Type.Any())),
                      headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
                      path: Type.String(),
                      status: Type.Integer(),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Return a list of operation responses.',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  code: Type.Integer(),
                  details: Type.Optional(Type.Any()),
                  errno: Type.Integer(),
                  error: Type.String(),
                  info: Type.Optional(Type.String()),
                  message: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'The request was badly formatted.',
      },
      default: {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  code: Type.Integer(),
                  details: Type.Optional(Type.Any()),
                  errno: Type.Integer(),
                  error: Type.String(),
                  info: Type.Optional(Type.String()),
                  message: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
        description: 'an unknown error occurred.',
      },
    },
    security: [],
    tags: ['Batch'],
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        defaults: Type.Optional(
          Type.Object({
            body: Type.Optional(Type.Record(Type.String(), Type.Any())),
            headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
            method: Type.Optional(
              Type.Union([
                Type.Literal('GET'),
                Type.Literal('HEAD'),
                Type.Literal('DELETE'),
                Type.Literal('TRACE'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('PATCH'),
              ]),
            ),
            path: Type.Optional(Type.String({ pattern: '^/' })),
          }),
        ),
        requests: Type.Array(
          Type.Object({
            body: Type.Optional(Type.Record(Type.String(), Type.Any())),
            headers: Type.Optional(Type.Record(Type.String(), Type.Any())),
            method: Type.Optional(
              Type.Union([
                Type.Literal('GET'),
                Type.Literal('HEAD'),
                Type.Literal('DELETE'),
                Type.Literal('TRACE'),
                Type.Literal('POST'),
                Type.Literal('PUT'),
                Type.Literal('PATCH'),
              ]),
            ),
            path: Type.String({ pattern: '^/' }),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
