import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const enterpriseHubsHandler = new Hono().get(
  '/enterprise_hubs',
  sValidator(
    'query',
    z.object({
      query: z.string().exactOptional(),
      sort: z.string().default('relevance').exactOptional(),
      direction: z.enum(['ASC', 'DESC']).exactOptional(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
