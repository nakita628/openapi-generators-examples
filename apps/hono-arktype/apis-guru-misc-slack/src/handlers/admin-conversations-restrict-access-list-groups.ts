import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  sValidator('query', type({ token: 'string', channel_id: 'string', 'team_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
