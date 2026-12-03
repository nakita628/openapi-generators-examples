import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
  postXAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
