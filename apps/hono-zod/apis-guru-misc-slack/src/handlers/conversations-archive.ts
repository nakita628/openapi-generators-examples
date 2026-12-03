import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsArchiveHandler = new Hono().post(
  '/conversations.archive',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'ID of conversation to archive' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
