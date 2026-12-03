import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceSelectAggregateResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.SelectAggregateResourceConfig',
  postXAmzTargetStarlingDoveServiceSelectAggregateResourceConfigHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
