import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720TagResourceHandler } from '../routes'

export const xAmzTargetAwsProton20200720TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.TagResource',
  postXAmzTargetAwsProton20200720TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
