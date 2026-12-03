import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateAliasHandler } from '../routes'

export const xAmzTargetGameLiftUpdateAliasHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateAlias',
  postXAmzTargetGameLiftUpdateAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
