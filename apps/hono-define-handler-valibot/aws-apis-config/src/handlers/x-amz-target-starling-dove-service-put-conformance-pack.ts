import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServicePutConformancePackHandler } from '../routes'

export const xAmzTargetStarlingDoveServicePutConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.PutConformancePack',
  postXAmzTargetStarlingDoveServicePutConformancePackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
