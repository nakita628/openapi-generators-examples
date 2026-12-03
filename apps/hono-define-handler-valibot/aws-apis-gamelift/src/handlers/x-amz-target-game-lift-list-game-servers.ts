import { Hono } from 'hono'
import { postXAmzTargetGameLiftListGameServersHandler } from '../routes'

export const xAmzTargetGameLiftListGameServersHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListGameServers',
  postXAmzTargetGameLiftListGameServersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
