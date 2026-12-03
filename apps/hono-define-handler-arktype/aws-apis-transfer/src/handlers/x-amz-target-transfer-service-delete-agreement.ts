import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDeleteAgreementHandler } from '../routes'

export const xAmzTargetTransferServiceDeleteAgreementHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DeleteAgreement',
  postXAmzTargetTransferServiceDeleteAgreementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
