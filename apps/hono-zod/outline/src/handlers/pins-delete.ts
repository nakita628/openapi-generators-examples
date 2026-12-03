import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsDeleteHandler = new Hono().post(
  '/pins.delete',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the pin.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
