import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServicesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServicesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServices',
  postXAmzTargetAwsProton20200720ListServicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
