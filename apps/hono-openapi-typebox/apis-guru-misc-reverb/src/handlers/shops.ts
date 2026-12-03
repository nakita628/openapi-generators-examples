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

export const shopsHandler = new Hono()
  .get(
    '/shops/:id/storefronts',
    describeRoute({
      description: 'Get storefront details on a shop.',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get storefront details on a shop.',
      tags: ['shops'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:shop_id/shipping_profiles',
    describeRoute({
      description: 'List of shipping profiles for your shop',
      responses: { default: { description: 'Unexpected error' } },
      security: [{ oauth2: ['read_profile'] }],
      summary: 'List of shipping profiles for your shop',
      tags: ['shops'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shop_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug',
    describeRoute({
      description: 'Get details on a shop.',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get details on a shop.',
      tags: ['shops'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_listing_count: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback',
    describeRoute({
      description: "Get seller's feedback",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Get seller's feedback",
      tags: ['shops'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/buyer',
    describeRoute({
      description: "Get seller's feedback as a buyer",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Get seller's feedback as a buyer",
      tags: ['shops'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shops/:slug/feedback/seller',
    describeRoute({
      description: "Get seller's feedback as a seller",
      responses: { default: { description: 'Unexpected error' } },
      summary: "Get seller's feedback as a seller",
      tags: ['shops'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
