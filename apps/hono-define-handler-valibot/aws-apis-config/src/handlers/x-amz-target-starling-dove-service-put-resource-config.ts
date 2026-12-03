import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutResourceConfig',
  postXAmzTargetStarlingDoveServicePutResourceConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
