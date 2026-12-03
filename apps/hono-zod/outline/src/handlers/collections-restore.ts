import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsRestoreHandler = new Hono().post(
  '/collections.restore',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
