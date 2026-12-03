import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reactionsAddHandler = new Hono().post(
  '/reactions.add',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({ description: 'Channel where the message to add reaction to was posted.' }),
      name: z.string().meta({ description: 'Reaction (emoji) name.' }),
      timestamp: z.string().meta({ description: 'Timestamp of the message to add reaction to.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
