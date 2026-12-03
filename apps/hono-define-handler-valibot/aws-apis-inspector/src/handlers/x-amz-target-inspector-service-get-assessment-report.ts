import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceGetAssessmentReportHandler } from '../routes'

export const xAmzTargetInspectorServiceGetAssessmentReportHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.GetAssessmentReport',
  postXAmzTargetInspectorServiceGetAssessmentReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
