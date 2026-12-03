import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsSetPurposeHandler = new Hono().post(
  '/conversations.setPurpose',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z
        .string()
        .meta({ description: 'Conversation to set the purpose of' })
        .exactOptional(),
      purpose: z.string().meta({ description: 'A new, specialer purpose' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
