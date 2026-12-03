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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({ status: Type.Optional(Type.Literal('OK')) })),
            ),
          },
          'text/xml': {
            schema: { $ref: '#/paths/~1/get/responses/200/content/application~1json/schema' },
          },
        },
        description: 'Return Status OK and/or resource list',
      },
    },
    summary: 'List global resources',
    tags: ['global'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        hypermedia: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal('no')], { default: 'yes' }),
        ),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('text/html'),
              Type.Literal('text/xml'),
              Type.Literal('application/xml'),
            ],
            { default: 'application/json' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
