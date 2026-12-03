import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetAggregateResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetAggregateResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetAggregateResourceConfig',
  postXAmzTargetStarlingDoveServiceGetAggregateResourceConfigHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
