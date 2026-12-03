import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
