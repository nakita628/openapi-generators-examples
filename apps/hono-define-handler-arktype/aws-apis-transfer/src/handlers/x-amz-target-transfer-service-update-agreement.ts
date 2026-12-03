import { Hono } from 'hono'
import { postXAmzTargetTransferServiceUpdateAgreementHandler } from '../routes'

export const xAmzTargetTransferServiceUpdateAgreementHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.UpdateAgreement',
  postXAmzTargetTransferServiceUpdateAgreementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
