import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutConfigurationAggregatorHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutConfigurationAggregatorHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConfigurationAggregator',
  postXAmzTargetStarlingDoveServicePutConfigurationAggregatorHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
