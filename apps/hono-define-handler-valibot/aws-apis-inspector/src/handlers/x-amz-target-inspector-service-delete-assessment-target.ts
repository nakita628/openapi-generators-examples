import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDeleteAssessmentTargetHandler } from '../routes'

export const xAmzTargetInspectorServiceDeleteAssessmentTargetHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DeleteAssessmentTarget',
  postXAmzTargetInspectorServiceDeleteAssessmentTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
