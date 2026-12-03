import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { RegionsSchema } from '../components'

export const regionsHandler = new Hono().get(
  '/regions/:source_language',
  describeRoute({
    description:
      'Returns a list of the available [regions](documentation/glossary?term=regions) for a given monolingual language dataset.\n',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RegionsSchema)) },
        },
        description: 'Successful response.',
      },
      '404': { description: 'Unknown source_language.' },
    },
    summary: 'Lists available regions in a monolingual dataset',
    tags: ['Utility'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ source_language: Schema.Literal('en') })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        app_id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('5037d509'))),
        app_key: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('4dc1aebaa63721f0f8e79a55e2514bc7')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
