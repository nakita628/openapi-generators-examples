import { Hono } from 'hono'
import { postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler } from '../routes'

export const xAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.ListServicePipelineProvisionedResources',
    postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
