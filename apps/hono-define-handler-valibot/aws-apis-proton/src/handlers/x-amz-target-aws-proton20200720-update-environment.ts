import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateEnvironmentHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateEnvironmentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateEnvironment',
  postXAmzTargetAwsProton20200720UpdateEnvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
