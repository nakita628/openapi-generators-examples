import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRetentionConfiguration',
  postXAmzTargetStarlingDoveServiceDeleteRetentionConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
