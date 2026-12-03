import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsLeaveHandler = new Hono().post(
  '/conversations.leave',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'Conversation to leave' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
