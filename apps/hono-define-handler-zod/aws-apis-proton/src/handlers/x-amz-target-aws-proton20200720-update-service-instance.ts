import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720UpdateServiceInstanceHandler } from '../routes'

export const xAmzTargetAwsProton20200720UpdateServiceInstanceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.UpdateServiceInstance',
  postXAmzTargetAwsProton20200720UpdateServiceInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
