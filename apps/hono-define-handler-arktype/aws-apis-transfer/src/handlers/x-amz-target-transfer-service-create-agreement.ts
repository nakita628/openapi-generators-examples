import { Hono } from 'hono'
import { postXAmzTargetTransferServiceCreateAgreementHandler } from '../routes'

export const xAmzTargetTransferServiceCreateAgreementHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.CreateAgreement',
  postXAmzTargetTransferServiceCreateAgreementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
