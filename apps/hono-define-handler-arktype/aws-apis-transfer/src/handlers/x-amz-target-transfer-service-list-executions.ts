import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListExecutionsHandler } from '../routes'

export const xAmzTargetTransferServiceListExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListExecutions',
  postXAmzTargetTransferServiceListExecutionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
