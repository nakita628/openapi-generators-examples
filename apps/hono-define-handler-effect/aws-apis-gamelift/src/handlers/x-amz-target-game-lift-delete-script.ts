import { Hono } from 'hono'
import { postXAmzTargetGameLiftDeleteScriptHandler } from '../routes'

export const xAmzTargetGameLiftDeleteScriptHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.DeleteScript',
  postXAmzTargetGameLiftDeleteScriptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
