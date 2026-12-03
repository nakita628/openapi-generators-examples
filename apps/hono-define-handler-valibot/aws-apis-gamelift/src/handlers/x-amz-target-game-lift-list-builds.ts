import { Hono } from 'hono'
import { postXAmzTargetGameLiftListBuildsHandler } from '../routes'

export const xAmzTargetGameLiftListBuildsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListBuilds',
  postXAmzTargetGameLiftListBuildsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
