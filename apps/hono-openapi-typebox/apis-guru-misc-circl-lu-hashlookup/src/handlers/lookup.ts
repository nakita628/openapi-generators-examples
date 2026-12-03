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

export const lookupHandler = new Hono()
  .get(
    '/lookup/md5/:md5',
    describeRoute({
      description: 'Lookup MD5.',
      operationId: 'get_lookup_md5',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'MD5 value incorrect, expecting a MD5 value in hex format' },
        '404': { description: 'Non existing MD5' },
      },
      tags: ['default'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ md5: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/sha1/:sha1',
    describeRoute({
      description: 'Lookup SHA-1.',
      operationId: 'get_lookup_sha1',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'SHA1 value incorrect, expecting a SHA1 value in hex format' },
        '404': { description: 'Non existing SHA1' },
      },
      tags: ['default'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sha1: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lookup/sha256/:sha256',
    describeRoute({
      description: 'Lookup SHA-256.',
      operationId: 'get_lookup_sha256',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'SHA-256 value incorrect, expecting a SHA-256 value in hex format' },
        '404': { description: 'Non existing SHA-256' },
      },
      tags: ['default'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sha256: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
