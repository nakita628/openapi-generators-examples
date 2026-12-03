import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServiceHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateService',
  postXAmzTargetAwsProton20200720UpdateServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
