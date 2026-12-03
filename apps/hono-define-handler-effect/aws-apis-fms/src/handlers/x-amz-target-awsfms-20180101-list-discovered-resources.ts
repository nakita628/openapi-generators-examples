import { Hono } from 'hono'
import { postXAmzTargetAWSFMS20180101ListDiscoveredResourcesHandler } from '../routes'

export const xAmzTargetAwsfms20180101ListDiscoveredResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
  postXAmzTargetAWSFMS20180101ListDiscoveredResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
