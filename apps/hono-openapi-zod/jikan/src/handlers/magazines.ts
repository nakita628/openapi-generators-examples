import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { MagazinesQueryOrderbySchema, SearchQuerySortSchema, MagazinesSchema } from '../components'

export const magazinesHandler = new Hono().get(
  '/magazines',
  describeRoute({
    tags: ['magazines'],
    operationId: 'getMagazines',
    responses: {
      '200': {
        description: 'Returns magazines collection',
        content: { 'application/json': { schema: resolver(MagazinesSchema) } },
      },
      '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
    },
  }),
  validator(
    'query',
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      order_by: MagazinesQueryOrderbySchema.exactOptional(),
      sort: SearchQuerySortSchema.exactOptional(),
      letter: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
