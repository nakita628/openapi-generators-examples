import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListComponentOutputsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListComponentOutputsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListComponentOutputs',
  postXAmzTargetAwsProton20200720ListComponentOutputsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
