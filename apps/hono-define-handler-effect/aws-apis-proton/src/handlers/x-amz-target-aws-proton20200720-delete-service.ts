import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720DeleteServiceHandler } from '../routes'

export const xAmzTargetAwsProton20200720DeleteServiceHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.DeleteService',
  postXAmzTargetAwsProton20200720DeleteServiceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
