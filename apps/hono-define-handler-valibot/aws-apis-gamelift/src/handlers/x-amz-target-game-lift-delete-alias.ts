import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteAliasHandler } from '../routes'

export const xAmzTargetGameLiftDeleteAliasHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteAlias',
  postXAmzTargetGameLiftDeleteAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
