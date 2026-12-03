import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeAssessmentRunsHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeAssessmentRunsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentRuns',
  postXAmzTargetInspectorServiceDescribeAssessmentRunsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
