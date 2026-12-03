import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails',
    postXAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
