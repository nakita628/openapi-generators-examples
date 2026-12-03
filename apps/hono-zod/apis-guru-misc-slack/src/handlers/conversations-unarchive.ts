import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsUnarchiveHandler = new Hono().post(
  '/conversations.unarchive',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'ID of conversation to unarchive' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
