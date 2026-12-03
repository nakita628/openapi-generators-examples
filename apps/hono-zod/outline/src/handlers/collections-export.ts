import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsExportHandler = new Hono().post(
  '/collections.export',
  sValidator(
    'json',
    z.object({
      format: z.enum(['outline-markdown', 'json', 'html', 'okf']).exactOptional(),
      id: z.uuid(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
