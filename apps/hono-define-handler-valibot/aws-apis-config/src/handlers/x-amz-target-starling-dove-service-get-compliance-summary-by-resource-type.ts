import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType',
    postXAmzTargetStarlingDoveServiceGetComplianceSummaryByResourceTypeHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
