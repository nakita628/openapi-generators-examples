import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetEnvironmentHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetEnvironmentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetEnvironment',
  postXAmzTargetAwsProton20200720GetEnvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
