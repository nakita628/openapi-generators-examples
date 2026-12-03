import { Hono } from 'hono'
import { patchCancelCertificateTransferCertificateIdHandler } from '../routes'

export const cancelCertificateTransferHandler = new Hono().patch(
  '/cancel-certificate-transfer/:certificateId',
  patchCancelCertificateTransferCertificateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
