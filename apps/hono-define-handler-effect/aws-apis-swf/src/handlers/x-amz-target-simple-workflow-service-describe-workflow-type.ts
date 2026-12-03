import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DescribeWorkflowType',
  postXAmzTargetSimpleWorkflowServiceDescribeWorkflowTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
