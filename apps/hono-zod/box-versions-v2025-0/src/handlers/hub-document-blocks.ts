import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hubDocumentBlocksHandler = new Hono().get(
  '/hub_document_blocks',
  sValidator(
    'query',
    z.object({
      hub_id: z.string(),
      page_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'box-version': z.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
