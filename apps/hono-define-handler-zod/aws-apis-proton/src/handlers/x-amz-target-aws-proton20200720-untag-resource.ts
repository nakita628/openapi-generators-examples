import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UntagResourceHandler } from '../routes'

export const xAmzTargetAwsProton20200720UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UntagResource',
  postXAmzTargetAwsProton20200720UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
