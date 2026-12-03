import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchema, TopSearchesSchema } from '../components'

export const topSearchesHandler = new Hono().get(
  '/top_searches',
  describeRoute({
    description: 'Lists the 10 most searched terms.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TopSearchesSchema) } },
        description: 'OK',
      },
      '5XX': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Server error.',
      },
    },
    summary: 'Get list of the 10 most searched terms',
    tags: ['Autocomplete'],
  }),
  validator('query', v.partial(v.object({ locale: v.nullable(v.string()) }))),
  (c) => { throw new Error('Not implemented') },
)
