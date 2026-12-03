import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RankingsResponseSchema } from '../components'

export const rankingsHandler = new Hono().get(
  '/rankings',
  describeRoute({
    operationId: 'get_rankings',
    summary: 'GET /rankings',
    description: 'Top players by hero',
    tags: ['rankings'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(RankingsResponseSchema)),
          },
        },
      },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
