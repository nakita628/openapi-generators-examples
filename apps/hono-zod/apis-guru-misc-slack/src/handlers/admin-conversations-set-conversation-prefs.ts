import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channel_id: z.string().meta({ description: 'The channel to set the prefs for' }),
      prefs: z
        .string()
        .meta({ description: 'The prefs for this channel in a stringified JSON format.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
