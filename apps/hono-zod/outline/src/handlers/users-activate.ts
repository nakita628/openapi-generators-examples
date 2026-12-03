import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersActivateHandler = new Hono().post(
  '/users.activate',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
