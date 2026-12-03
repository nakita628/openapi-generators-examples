import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListComponentsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListComponentsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListComponents',
  postXAmzTargetAwsProton20200720ListComponentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
