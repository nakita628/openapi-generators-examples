import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('query', z.object({ locale: z.string().nullable().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
