import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceStopAssessmentRunHandler } from '../routes'

export const xAmzTargetInspectorServiceStopAssessmentRunHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.StopAssessmentRun',
  postXAmzTargetInspectorServiceStopAssessmentRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
