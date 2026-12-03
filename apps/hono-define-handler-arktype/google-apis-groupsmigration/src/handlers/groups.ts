import { Hono } from 'hono'
import { postGroupsV1GroupsGroupIdArchiveHandler } from '../routes'

export const groupsHandler = new Hono().post(
  '/groups/v1/groups/:groupId/archive',
  postGroupsV1GroupsGroupIdArchiveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
