import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceListWorkflowTypesHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceListWorkflowTypesHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
  postXAmzTargetSimpleWorkflowServiceListWorkflowTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
