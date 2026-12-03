import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fileOperationsRedirectHandler = new Hono().post(
  '/fileOperations.redirect',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the file operation.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
