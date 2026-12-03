import { Hono } from 'hono'
import { postXAmzTargetTransferServiceSendWorkflowStepStateHandler } from '../routes'

export const xAmzTargetTransferServiceSendWorkflowStepStateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.SendWorkflowStepState',
  postXAmzTargetTransferServiceSendWorkflowStepStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
