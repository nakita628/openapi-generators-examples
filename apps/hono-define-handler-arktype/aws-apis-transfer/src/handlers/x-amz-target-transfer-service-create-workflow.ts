import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateWorkflowHandler } from '../routes'

export const xAmzTargetTransferServiceCreateWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateWorkflow',
  postXAmzTargetTransferServiceCreateWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
