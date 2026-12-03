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

export const openapiHandler = new Hono()
  .get(
    '/openapi',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OpenAPI v3 specification in JSON format retrieved successfully.',
        },
      },
      operationId: 'openapi',
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/openapi/v3',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OpenAPI v3 specification in JSON format retrieved successfully.',
        },
      },
      operationId: 'openapiv3',
      description: 'Retrieves the OpenAPI v3 specification in JSON format.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
