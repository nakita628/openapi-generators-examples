import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteEnvironmentHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteEnvironmentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteEnvironment',
  postXAmzTargetAwsProton20200720DeleteEnvironmentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
