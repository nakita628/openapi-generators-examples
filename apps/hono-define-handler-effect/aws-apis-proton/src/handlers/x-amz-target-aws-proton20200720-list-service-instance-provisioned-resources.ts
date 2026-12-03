import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.ListServiceInstanceProvisionedResources',
    postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
