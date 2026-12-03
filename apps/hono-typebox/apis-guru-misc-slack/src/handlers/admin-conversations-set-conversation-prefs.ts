import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({ description: 'The channel to set the prefs for' }),
      prefs: Type.String({
        description: 'The prefs for this channel in a stringified JSON format.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
