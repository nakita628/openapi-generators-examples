import { Hono } from 'hono'
import { postXAmzTargetHealthLakeListTagsForResourceHandler } from '../routes'

export const xAmzTargetHealthLakeListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=HealthLake.ListTagsForResource',
  postXAmzTargetHealthLakeListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
