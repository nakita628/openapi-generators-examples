import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConfigurationAggregator',
  postXAmzTargetStarlingDoveServiceDeleteConfigurationAggregatorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
