import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsJoinHandler = new Hono().post(
  '/conversations.join',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'ID of conversation to join' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
