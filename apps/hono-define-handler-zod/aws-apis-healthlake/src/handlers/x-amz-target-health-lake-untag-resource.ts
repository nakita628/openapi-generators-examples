import { Hono } from 'hono'
import { postXAmzTargetHealthLakeUntagResourceHandler } from '../routes'

export const xAmzTargetHealthLakeUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.UntagResource',
  postXAmzTargetHealthLakeUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
