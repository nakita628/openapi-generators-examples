import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const timestagsHandler = new Hono().get(
  '/timestags',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(z.array(z.string()))) } },
        description: 'An array of tags',
      },
    },
  }),
  validator(
    'query',
    z.object({
      query: z.string(),
      filter: z.enum(['Des', 'Geo', 'Org', 'Per']).exactOptional(),
      max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
