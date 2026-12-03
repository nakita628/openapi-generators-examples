import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EventSchema } from '../components'

export const queryJsonHandler = new Hono().get(
  '/query.json',
  describeRoute({
    description: 'Geographic API',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(z.object({ results: z.array(EventSchema).exactOptional() })),
          },
        },
        description: 'An array of events',
      },
    },
    summary: 'Geographic API',
    tags: ['Events'],
  }),
  validator(
    'query',
    z.object({
      name: z.string().exactOptional(),
      latitude: z.string().exactOptional(),
      longitude: z.string().exactOptional(),
      elevation: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sw: z.string().exactOptional(),
      query: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      date_range: z.string().exactOptional(),
      facets: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
      sort: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
