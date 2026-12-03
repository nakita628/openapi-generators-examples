import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    postXAmzTargetStarlingDoveServiceGetConformancePackComplianceSummaryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
