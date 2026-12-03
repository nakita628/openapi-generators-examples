import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  sValidator('header', v.object({ token: v.string() })),
  sValidator(
    'form',
    v.object({
      channel_id: v.pipe(v.string(), v.description('The channel to set the prefs for')),
      prefs: v.pipe(
        v.string(),
        v.description('The prefs for this channel in a stringified JSON format.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
