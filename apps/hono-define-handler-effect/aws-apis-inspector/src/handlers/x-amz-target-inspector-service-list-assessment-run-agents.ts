import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListAssessmentRunAgentsHandler } from '../routes'

export const xAmzTargetInspectorServiceListAssessmentRunAgentsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
  postXAmzTargetInspectorServiceListAssessmentRunAgentsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
