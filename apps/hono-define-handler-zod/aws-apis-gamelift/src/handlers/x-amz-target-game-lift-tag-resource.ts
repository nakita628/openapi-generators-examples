import { Hono } from 'hono'
import { postXAmzTargetGameLiftTagResourceHandler } from '../routes'

export const xAmzTargetGameLiftTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.TagResource',
  postXAmzTargetGameLiftTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
