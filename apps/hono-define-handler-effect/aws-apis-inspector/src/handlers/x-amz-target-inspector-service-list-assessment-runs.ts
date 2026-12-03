import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListAssessmentRunsHandler } from '../routes'

export const xAmzTargetInspectorServiceListAssessmentRunsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentRuns',
  postXAmzTargetInspectorServiceListAssessmentRunsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
