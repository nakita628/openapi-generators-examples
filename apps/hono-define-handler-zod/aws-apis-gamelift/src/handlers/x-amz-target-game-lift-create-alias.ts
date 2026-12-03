import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateAliasHandler } from '../routes'

export const xAmzTargetGameLiftCreateAliasHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateAlias',
  postXAmzTargetGameLiftCreateAliasHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
