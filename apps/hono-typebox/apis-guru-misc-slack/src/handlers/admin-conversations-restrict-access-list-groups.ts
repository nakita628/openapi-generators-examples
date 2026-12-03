import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  tbValidator(
    'query',
    Type.Object({
      token: Type.String(),
      channel_id: Type.String(),
      team_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
