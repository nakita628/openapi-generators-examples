import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101TagResourceHandler } from '../routes'

export const xAmzTargetAwsfms20180101TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.TagResource',
  postXAmzTargetAWSFMS20180101TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
