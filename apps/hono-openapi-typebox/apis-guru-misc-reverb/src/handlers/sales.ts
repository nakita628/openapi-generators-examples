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

export const salesHandler = new Hono()
  .get(
    '/sales/reverb',
    describeRoute({
      description: 'View upcoming and live Reverb official sales.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'View upcoming and live Reverb official sales.',
      tags: ['sales'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales/seller',
    describeRoute({
      description: 'View your created sales.',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_listings'] }],
      summary: 'View your created sales.',
      tags: ['sales'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sales/:sale_id/listings',
    describeRoute({
      description: 'Add listings to a sale',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Add listings to a sale',
      tags: ['sales'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sale_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales/:sale_id/listings',
    describeRoute({
      description: 'Remove a listing from a sale',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['write_listings'] }],
      summary: 'Remove a listing from a sale',
      tags: ['sales'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sale_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales/:slug',
    describeRoute({ responses: { default: { description: 'Unexpected error' } }, tags: ['sales'] }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
