import { Hono } from 'hono'
import { postXAmzTargetSimpleWorkflowServiceListActivityTypesHandler } from '../routes'

export const xAmzTargetSimpleWorkflowServiceListActivityTypesHandler = new Hono().post(
  '/#X-Amz-Target=SimpleWorkflowService.ListActivityTypes',
  postXAmzTargetSimpleWorkflowServiceListActivityTypesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
