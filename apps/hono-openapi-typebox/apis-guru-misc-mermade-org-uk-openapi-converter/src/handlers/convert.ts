import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const convertHandler = new Hono()
  .get(
    '/convert',
    describeRoute({
      description: '',
      operationId: 'convertUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'default',
        },
      },
      summary: 'Convert a Swagger 2.0 definition to OpenAPI 3.0.x from a URL',
      tags: ['conversion'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ url: Type.String({ format: 'uri' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/convert',
    describeRoute({
      description: '',
      operationId: 'convert',
      responses: {
        '200': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'default',
        },
        '400': {
          content: { 'application/json': { schema: {} }, 'application/x-yaml': { schema: {} } },
          description: 'Invalid request',
        },
      },
      summary: 'Convert a Swagger 2.0 definition passed in the body to OpenAPI 3.0.x ',
      tags: ['conversion'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          filename: Type.Optional(Type.String({ description: 'The file to upload and convert' })),
          source: Type.Optional(
            Type.String({ description: 'The text of a Swagger 2.0 definition to convert' }),
          ),
          validate: Type.Optional(Type.Literal('on')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
