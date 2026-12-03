import { Hono } from 'hono'
import { postXAmzTargetGameLiftUntagResourceHandler } from '../routes'

export const xAmzTargetGameLiftUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.UntagResource',
  postXAmzTargetGameLiftUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
