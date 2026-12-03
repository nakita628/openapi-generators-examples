import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { Sha1FileSchema } from '../components'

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

export const openapiShaHandler = new Hono().get(
  '/openapi.sha',
  describeRoute({
    tags: ['checksums'],
    summary: 'Checksum of this document',
    description: 'The SHA-1 checksum of openapi.json.',
    operationId: 'getOpenApiChecksum',
    responses: {
      '200': {
        description: 'Checksum of this document',
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Sha1FileSchema)) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
