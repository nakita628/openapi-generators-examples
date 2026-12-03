import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BannersSchema } from '../components'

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

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  describeRoute({
    description:
      'Lists the banners registered for a given query. Check the [configuring banners documentation](https://help.vtex.com/en/tracks/vtex-intelligent-search--19wrbB7nEQcmwzDPl1l4Cb/4ViKEivLJtJsvpaW0aqIQ5) for a full explanation of the banner feature.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(BannersSchema)) } },
        description: 'OK',
      },
    },
    summary: 'Get list of banners registered for query',
    tags: ['Product List Page'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        facets: Type.Optional(Type.Union([Type.String({ default: '/' }), Type.Null()])),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        query: Type.Optional(Type.String()),
        locale: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
