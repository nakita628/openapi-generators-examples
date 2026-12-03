import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        channel_id: Schema.String,
        team_id: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
