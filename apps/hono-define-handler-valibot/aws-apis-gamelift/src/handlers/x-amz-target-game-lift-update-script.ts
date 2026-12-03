import { Hono } from 'hono'
import { postXAmzTargetGameLiftUpdateScriptHandler } from '../routes'

export const xAmzTargetGameLiftUpdateScriptHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UpdateScript',
  postXAmzTargetGameLiftUpdateScriptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
