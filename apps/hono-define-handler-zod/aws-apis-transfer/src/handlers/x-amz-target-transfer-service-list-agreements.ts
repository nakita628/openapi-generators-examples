import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListAgreementsHandler } from '../routes'

export const xAmzTargetTransferServiceListAgreementsHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListAgreements',
  postXAmzTargetTransferServiceListAgreementsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
