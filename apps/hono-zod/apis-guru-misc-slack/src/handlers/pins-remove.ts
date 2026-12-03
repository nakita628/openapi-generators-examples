import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pinsRemoveHandler = new Hono().post(
  '/pins.remove',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'Channel where the item is pinned to.' }),
      timestamp: z
        .string()
        .meta({ description: 'Timestamp of the message to un-pin.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
