import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceUntagResourceHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.UntagResource',
  postXAmzTargetStarlingDoveServiceUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
