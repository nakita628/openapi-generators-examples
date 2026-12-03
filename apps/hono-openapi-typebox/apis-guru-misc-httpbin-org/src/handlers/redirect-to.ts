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

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          url: Type.String(),
          status_code: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          status_code: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          url: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          status_code: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          url: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'TRACE',
    '/redirect-to',
    describeRoute({
      responses: { '302': { description: 'A redirection.' } },
      summary: '302/3XX Redirects to the given URL.',
      tags: ['Redirects'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
