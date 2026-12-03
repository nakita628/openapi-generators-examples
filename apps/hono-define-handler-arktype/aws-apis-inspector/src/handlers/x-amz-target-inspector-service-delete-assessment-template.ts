import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDeleteAssessmentTemplateHandler } from '../routes'

export const xAmzTargetInspectorServiceDeleteAssessmentTemplateHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DeleteAssessmentTemplate',
  postXAmzTargetInspectorServiceDeleteAssessmentTemplateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
