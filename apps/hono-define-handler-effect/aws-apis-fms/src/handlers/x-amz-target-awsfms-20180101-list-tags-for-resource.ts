import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListTagsForResource',
  postXAmzTargetAWSFMS20180101ListTagsForResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
