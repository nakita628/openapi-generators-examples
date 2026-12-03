import { Hono } from 'hono'
import { postXAmzTargetHealthLakeTagResourceHandler } from '../routes'

export const xAmzTargetHealthLakeTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.TagResource',
  postXAmzTargetHealthLakeTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
