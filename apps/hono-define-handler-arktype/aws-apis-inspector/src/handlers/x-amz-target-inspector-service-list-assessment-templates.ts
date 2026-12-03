import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceListAssessmentTemplatesHandler } from '../routes'

export const xAmzTargetInspectorServiceListAssessmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.ListAssessmentTemplates',
  postXAmzTargetInspectorServiceListAssessmentTemplatesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
