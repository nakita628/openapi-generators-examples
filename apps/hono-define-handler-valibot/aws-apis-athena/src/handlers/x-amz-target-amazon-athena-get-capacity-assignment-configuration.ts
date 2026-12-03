import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetCapacityAssignmentConfiguration',
  postXAmzTargetAmazonAthenaGetCapacityAssignmentConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
