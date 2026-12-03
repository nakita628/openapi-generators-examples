import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_id: Schema.String.annotate({ description: 'The channel to set the prefs for' }),
        prefs: Schema.String.annotate({
          description: 'The prefs for this channel in a stringified JSON format.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
