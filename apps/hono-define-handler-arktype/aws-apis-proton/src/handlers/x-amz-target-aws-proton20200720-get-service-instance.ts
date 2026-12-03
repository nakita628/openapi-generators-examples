import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720GetServiceInstanceHandler } from '../routes'

export const xAmzTargetAwsProton20200720GetServiceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceInstance',
  postXAmzTargetAwsProton20200720GetServiceInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
