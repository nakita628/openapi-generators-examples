import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateServiceInstanceHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateServiceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateServiceInstance',
  postXAmzTargetAwsProton20200720CreateServiceInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
