import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  sValidator(
    'query',
    z.object({ token: z.string(), channel_id: z.string(), team_id: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
