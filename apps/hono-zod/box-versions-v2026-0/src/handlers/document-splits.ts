import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocumentSplitCreateRequestSchema } from '../components'

export const documentSplitsHandler = new Hono()
  .get(
    '/document_splits',
    sValidator(
      'query',
      z.object({
        marker: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/document_splits',
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    sValidator('json', DocumentSplitCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/document_splits/:document_split_id',
    sValidator('param', z.object({ document_split_id: z.string() })),
    sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
    (c) => { throw new Error('Not implemented') },
  )
