import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceDeleteConformancePackHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceDeleteConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConformancePack',
  postXAmzTargetStarlingDoveServiceDeleteConformancePackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
