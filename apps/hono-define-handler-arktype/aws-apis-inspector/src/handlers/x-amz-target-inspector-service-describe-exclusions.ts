import { Hono } from 'hono'
import { postXAmzTargetInspectorServiceDescribeExclusionsHandler } from '../routes'

export const xAmzTargetInspectorServiceDescribeExclusionsHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.DescribeExclusions',
  postXAmzTargetInspectorServiceDescribeExclusionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
