import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListAssessmentTargetsHandler } from '../routes'

export const xAmzTargetInspectorServiceListAssessmentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentTargets',
  postXAmzTargetInspectorServiceListAssessmentTargetsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
