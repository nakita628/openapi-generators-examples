import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeWorkflowHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeWorkflowHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeWorkflow',
  postXAmzTargetTransferServiceDescribeWorkflowHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
