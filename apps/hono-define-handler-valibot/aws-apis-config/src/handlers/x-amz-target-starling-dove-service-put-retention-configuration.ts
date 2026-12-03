import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutRetentionConfigurationHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutRetentionConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutRetentionConfiguration',
  postXAmzTargetStarlingDoveServicePutRetentionConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
