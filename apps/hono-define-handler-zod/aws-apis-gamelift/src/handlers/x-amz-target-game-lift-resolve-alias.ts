import { Hono } from 'hono'
import { postXAmzTargetGameLiftResolveAliasHandler } from '../routes'

export const xAmzTargetGameLiftResolveAliasHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ResolveAlias',
  postXAmzTargetGameLiftResolveAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
