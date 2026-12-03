import { Hono } from 'hono'
import { postXAmzTargetGameLiftListTagsForResourceHandler } from '../routes'

export const xAmzTargetGameLiftListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListTagsForResource',
  postXAmzTargetGameLiftListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
