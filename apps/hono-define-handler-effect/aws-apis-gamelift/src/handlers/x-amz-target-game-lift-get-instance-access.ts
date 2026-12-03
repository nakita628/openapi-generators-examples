import { Hono } from 'hono'
import { postXAmzTargetGameLiftGetInstanceAccessHandler } from '../routes'

export const xAmzTargetGameLiftGetInstanceAccessHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.GetInstanceAccess',
  postXAmzTargetGameLiftGetInstanceAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
