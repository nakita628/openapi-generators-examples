import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersSuspendHandler = new Hono().post(
  '/users.suspend',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the user.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
