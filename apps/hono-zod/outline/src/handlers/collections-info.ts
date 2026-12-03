import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsInfoHandler = new Hono().post(
  '/collections.info',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
