import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteWorkflowHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteWorkflow',
  postXAmzTargetTransferServiceDeleteWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
