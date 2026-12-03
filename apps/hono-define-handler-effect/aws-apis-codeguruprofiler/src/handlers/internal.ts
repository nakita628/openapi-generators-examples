import { Hono } from 'hono'
import {
  getInternalFindingsReportsHandler,
  getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeHandler,
  getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeHandler,
  postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackHandler,
} from '../routes'

export const internalHandler = new Hono()
  .get(
    '/internal/findingsReports',
    getInternalFindingsReportsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/internal/profilingGroups/:profilingGroupName/recommendations#endTime&startTime',
    getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/internal/profilingGroups/:profilingGroupName/findingsReports#endTime&startTime',
    getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTimeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/internal/profilingGroups/:profilingGroupName/anomalies/:anomalyInstanceId/feedback',
    postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedbackHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
