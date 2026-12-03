import { Hono } from 'hono'
import { postXAmzTargetTransferServiceListCertificatesHandler } from '../routes'

export const xAmzTargetTransferServiceListCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=TransferService.ListCertificates',
  postXAmzTargetTransferServiceListCertificatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
