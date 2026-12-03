import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServiceInstanceOutputsHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServiceInstanceOutputsHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceOutputs',
  postXAmzTargetAwsProton20200720ListServiceInstanceOutputsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
