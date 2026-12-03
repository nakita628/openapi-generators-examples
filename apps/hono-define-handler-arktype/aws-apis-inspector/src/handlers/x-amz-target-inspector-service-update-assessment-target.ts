import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceUpdateAssessmentTargetHandler } from '../routes'

export const xAmzTargetInspectorServiceUpdateAssessmentTargetHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.UpdateAssessmentTarget',
  postXAmzTargetInspectorServiceUpdateAssessmentTargetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
