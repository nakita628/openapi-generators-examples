import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const revisionsExportHandler = new Hono().post(
  '/revisions.export',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
