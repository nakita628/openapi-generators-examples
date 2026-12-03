import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101UntagResourceHandler } from '../routes'

export const xAmzTargetAwsfms20180101UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.UntagResource',
  postXAmzTargetAWSFMS20180101UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
