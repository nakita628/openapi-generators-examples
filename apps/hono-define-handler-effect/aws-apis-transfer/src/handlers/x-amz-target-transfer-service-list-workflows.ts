import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListWorkflowsHandler } from '../routes'

export const xAmzTargetTransferServiceListWorkflowsHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListWorkflows',
  postXAmzTargetTransferServiceListWorkflowsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
