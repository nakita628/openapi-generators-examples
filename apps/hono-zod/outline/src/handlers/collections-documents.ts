import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsDocumentsHandler = new Hono().post(
  '/collections.documents',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
