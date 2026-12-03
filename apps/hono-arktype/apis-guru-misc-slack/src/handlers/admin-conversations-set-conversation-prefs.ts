import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_id: type('string').describe('The channel to set the prefs for'),
      prefs: type('string').describe('The prefs for this channel in a stringified JSON format.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
