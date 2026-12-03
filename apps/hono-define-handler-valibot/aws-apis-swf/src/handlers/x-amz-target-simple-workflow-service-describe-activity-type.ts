import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceDescribeActivityTypeHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceDescribeActivityTypeHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.DescribeActivityType',
  postXAmzTargetSimpleWorkflowServiceDescribeActivityTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
