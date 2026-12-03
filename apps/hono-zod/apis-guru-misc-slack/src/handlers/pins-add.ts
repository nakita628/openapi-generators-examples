import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsAddHandler = new Hono().post(
  '/pins.add',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'Channel to pin the item in.' }),
      timestamp: z
        .string()
        .meta({ description: 'Timestamp of the message to pin.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
