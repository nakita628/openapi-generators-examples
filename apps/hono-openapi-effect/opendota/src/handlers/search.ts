import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SearchResponseSchema } from '../components'

export const searchHandler = new Hono().get(
  '/search',
  describeRoute({
    operationId: 'get_search',
    summary: 'GET /search',
    description: 'Search players by personaname.',
    tags: ['search'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SearchResponseSchema))),
          },
        },
      },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
