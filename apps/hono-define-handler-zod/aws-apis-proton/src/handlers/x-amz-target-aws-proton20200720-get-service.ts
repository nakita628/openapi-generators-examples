import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetService',
  postXAmzTargetAwsProton20200720GetServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
