import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary',
    postXAmzTargetStarlingDoveServiceGetAggregateConformancePackComplianceSummaryHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
