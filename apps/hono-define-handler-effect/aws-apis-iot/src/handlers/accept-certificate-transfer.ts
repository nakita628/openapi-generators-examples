import { Hono } from 'hono'
import { patchAcceptCertificateTransferCertificateIdHandler } from '../routes'

export const acceptCertificateTransferHandler = new Hono().patch(
  '/accept-certificate-transfer/:certificateId',
  patchAcceptCertificateTransferCertificateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
