import { Hono } from 'hono'
import { postXAmzTargetGameLiftListScriptsHandler } from '../routes'

export const xAmzTargetGameLiftListScriptsHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListScripts',
  postXAmzTargetGameLiftListScriptsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
