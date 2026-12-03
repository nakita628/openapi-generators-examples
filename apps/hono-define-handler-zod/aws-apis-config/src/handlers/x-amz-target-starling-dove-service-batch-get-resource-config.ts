import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceBatchGetResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceBatchGetResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.BatchGetResourceConfig',
  postXAmzTargetStarlingDoveServiceBatchGetResourceConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
