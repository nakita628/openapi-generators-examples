import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720CreateComponentHandler } from '../routes'

export const xAmzTargetAwsProton20200720CreateComponentHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.CreateComponent',
  postXAmzTargetAwsProton20200720CreateComponentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
