import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const conversationsRenameHandler = new Hono().post(
  '/conversations.rename',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      channel: z.string().meta({ description: 'ID of conversation to rename' }).exactOptional(),
      name: z.string().meta({ description: 'New name for conversation.' }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
