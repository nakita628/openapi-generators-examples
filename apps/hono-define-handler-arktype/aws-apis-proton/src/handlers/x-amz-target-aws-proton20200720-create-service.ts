import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateServiceHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateServiceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateService',
  postXAmzTargetAwsProton20200720CreateServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
