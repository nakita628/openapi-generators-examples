import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceCreateAssessmentTargetHandler } from '../routes'

export const xAmzTargetInspectorServiceCreateAssessmentTargetHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.CreateAssessmentTarget',
  postXAmzTargetInspectorServiceCreateAssessmentTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
