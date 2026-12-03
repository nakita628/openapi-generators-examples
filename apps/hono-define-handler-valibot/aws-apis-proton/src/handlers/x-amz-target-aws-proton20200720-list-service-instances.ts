import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServiceInstancesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServiceInstancesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListServiceInstances',
  postXAmzTargetAwsProton20200720ListServiceInstancesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
