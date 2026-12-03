import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceTagResourceHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.TagResource',
  postXAmzTargetStarlingDoveServiceTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
