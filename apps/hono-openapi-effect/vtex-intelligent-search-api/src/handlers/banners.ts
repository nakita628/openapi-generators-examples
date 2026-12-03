import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { BannersSchema } from '../components'

export const bannersHandler = new Hono().get(
  '/banners/:facets',
  describeRoute({
    description:
      'Lists the banners registered for a given query. Check the [configuring banners documentation](https://help.vtex.com/en/tracks/vtex-intelligent-search--19wrbB7nEQcmwzDPl1l4Cb/4ViKEivLJtJsvpaW0aqIQ5) for a full explanation of the banner feature.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(BannersSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Get list of banners registered for query',
    tags: ['Product List Page'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        facets: Schema.NullOr(Schema.String).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('/')),
        ),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
