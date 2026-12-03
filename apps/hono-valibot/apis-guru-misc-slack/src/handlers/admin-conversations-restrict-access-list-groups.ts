import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  sValidator(
    'query',
    v.object({ token: v.string(), channel_id: v.string(), team_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
