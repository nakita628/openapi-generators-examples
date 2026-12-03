import { Hono } from 'hono'
import { postXAmzTargetGameLiftCreateScriptHandler } from '../routes'

export const xAmzTargetGameLiftCreateScriptHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.CreateScript',
  postXAmzTargetGameLiftCreateScriptHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
