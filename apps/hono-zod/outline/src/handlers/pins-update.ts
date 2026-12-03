import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsUpdateHandler = new Hono().post(
  '/pins.update',
  sValidator(
    'json',
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the pin.' }),
      index: z.string().meta({ description: 'The fractional index to move the pin to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
