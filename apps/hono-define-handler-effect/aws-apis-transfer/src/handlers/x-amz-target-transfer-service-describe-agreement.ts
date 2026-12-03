import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeAgreementHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeAgreementHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeAgreement',
  postXAmzTargetTransferServiceDescribeAgreementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
