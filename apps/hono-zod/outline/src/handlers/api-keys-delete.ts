import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiKeysDeleteHandler = new Hono().post(
  '/apiKeys.delete',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the API key.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
