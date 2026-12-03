import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationHandler } from '../routes'

export const xAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.PutCapacityAssignmentConfiguration',
  postXAmzTargetAmazonAthenaPutCapacityAssignmentConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
