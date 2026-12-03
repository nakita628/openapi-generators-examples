import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NotModifiedResponse } from '../components'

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

export const openapiJsonHandler = new Hono().get(
  '/openapi.json',
  describeRoute({
    operationId: 'getOpenAPISpecJSON',
    tags: ['server'],
    security: [],
    summary: 'Get the OpenAPI document (JSON)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    responses: {
      '200': {
        description: 'The OpenAPI document.',
        headers: { ETag: { $ref: '#/components/headers/ETag' } },
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(Type.Object({}, { description: 'OpenAPI 3.0 document.' })),
            ),
          },
        },
      },
      '304': NotModifiedResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
