import { Hono } from 'hono'
import { postXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresHandler } from '../routes'

export const xAmzTargetStarlingDoveServiceListConformancePackComplianceScoresHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores',
    postXAmzTargetStarlingDoveServiceListConformancePackComplianceScoresHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
