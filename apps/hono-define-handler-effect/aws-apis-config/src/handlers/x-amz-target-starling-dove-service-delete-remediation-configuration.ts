import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
  postXAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
