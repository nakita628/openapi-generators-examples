import { Hono } from 'hono'
import { postXAmzTargetGameLiftListGameServerGroupsHandler } from '../routes'

export const xAmzTargetGameLiftListGameServerGroupsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListGameServerGroups',
  postXAmzTargetGameLiftListGameServerGroupsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
