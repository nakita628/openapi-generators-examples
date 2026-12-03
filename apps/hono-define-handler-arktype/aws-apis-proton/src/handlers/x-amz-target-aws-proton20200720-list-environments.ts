import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListEnvironmentsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListEnvironmentsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListEnvironments',
  postXAmzTargetAwsProton20200720ListEnvironmentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
