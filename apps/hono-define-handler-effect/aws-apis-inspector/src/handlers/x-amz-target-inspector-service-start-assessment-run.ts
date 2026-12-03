import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceStartAssessmentRunHandler } from '../routes'

export const xAmzTargetInspectorServiceStartAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.StartAssessmentRun',
  postXAmzTargetInspectorServiceStartAssessmentRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
