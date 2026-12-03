import { Hono } from 'hono'
import { postXAmzTargetTransferServiceDescribeCertificateHandler } from '../routes'

export const xAmzTargetTransferServiceDescribeCertificateHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.DescribeCertificate',
  postXAmzTargetTransferServiceDescribeCertificateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
