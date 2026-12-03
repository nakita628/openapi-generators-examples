import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsKickHandler = new Hono().post(
  '/conversations.kick',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({ description: 'ID of conversation to remove user from.' })
        .exactOptional(),
      user: z.string().meta({ description: 'User ID to be removed.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
