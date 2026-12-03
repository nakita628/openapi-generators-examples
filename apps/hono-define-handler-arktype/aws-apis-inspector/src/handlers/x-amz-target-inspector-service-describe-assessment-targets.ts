import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeAssessmentTargetsHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeAssessmentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTargets',
  postXAmzTargetInspectorServiceDescribeAssessmentTargetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
