import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const cacheHandler = new Hono()
  .get(
    '/cache',
    describeRoute({
      responses: { '200': { description: 'Cached response' }, '304': { description: 'Modified' } },
      summary:
        'Returns a 304 if an If-Modified-Since header or If-None-Match is present. Returns the same as a GET otherwise.',
      tags: ['Response inspection'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-modified-since': Type.Optional(Type.String()),
          'if-none-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cache/:value',
    describeRoute({
      responses: { '200': { description: 'Cache control set' } },
      summary: 'Sets a Cache-Control header for n seconds.',
      tags: ['Response inspection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          value: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
