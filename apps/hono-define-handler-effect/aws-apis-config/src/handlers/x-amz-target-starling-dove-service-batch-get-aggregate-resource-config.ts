import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.BatchGetAggregateResourceConfig',
  postXAmzTargetStarlingDoveServiceBatchGetAggregateResourceConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
