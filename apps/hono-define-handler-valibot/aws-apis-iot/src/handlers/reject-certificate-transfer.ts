import { Hono } from 'hono'
import { patchRejectCertificateTransferCertificateIdHandler } from '../routes'

export const rejectCertificateTransferHandler = new Hono().patch(
  '/reject-certificate-transfer/:certificateId',
  patchRejectCertificateTransferCertificateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
)
