import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceCreateAssessmentTemplateHandler } from '../routes'

export const xAmzTargetInspectorServiceCreateAssessmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.CreateAssessmentTemplate',
  postXAmzTargetInspectorServiceCreateAssessmentTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
