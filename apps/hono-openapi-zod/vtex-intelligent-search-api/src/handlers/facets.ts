import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FacetsSchema } from '../components'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  describeRoute({
    description: 'Lists the possible facets for a given query',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FacetsSchema) } },
        description: 'List of facets for the given query.',
      },
    },
    summary: 'Get list of the possible facets for a given query',
    tags: ['Product List Page'],
  }),
  validator('param', z.object({ facets: z.string().nullable().default('/') })),
  validator(
    'query',
    z.object({
      query: z.string().exactOptional(),
      locale: z.string().nullable().exactOptional(),
      hideUnavailableItems: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
