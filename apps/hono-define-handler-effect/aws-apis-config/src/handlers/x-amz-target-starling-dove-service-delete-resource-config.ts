import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteResourceConfigHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteResourceConfigHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteResourceConfig',
  postXAmzTargetStarlingDoveServiceDeleteResourceConfigHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
