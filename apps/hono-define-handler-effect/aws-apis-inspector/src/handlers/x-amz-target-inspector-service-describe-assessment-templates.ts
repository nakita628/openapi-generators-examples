import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates',
  postXAmzTargetInspectorServiceDescribeAssessmentTemplatesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
