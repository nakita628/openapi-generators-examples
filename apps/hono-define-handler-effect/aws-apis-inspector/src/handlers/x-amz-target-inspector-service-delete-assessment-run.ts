import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDeleteAssessmentRunHandler } from '../routes'

export const xAmzTargetInspectorServiceDeleteAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DeleteAssessmentRun',
  postXAmzTargetInspectorServiceDeleteAssessmentRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
