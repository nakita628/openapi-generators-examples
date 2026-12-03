import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    description: 'Search',
    operationId: 'Search_',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(IblSchema)) } },
        description: 'Default response',
      },
    },
    security: [],
    summary: 'Search',
    tags: ['Search'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.String,
        lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('web')),
        ),
        availability: Schema.Literals(['all', 'available']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('available')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
