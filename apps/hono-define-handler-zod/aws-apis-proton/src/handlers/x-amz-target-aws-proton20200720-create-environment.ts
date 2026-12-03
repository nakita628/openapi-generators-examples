import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateEnvironmentHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateEnvironmentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateEnvironment',
  postXAmzTargetAwsProton20200720CreateEnvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
