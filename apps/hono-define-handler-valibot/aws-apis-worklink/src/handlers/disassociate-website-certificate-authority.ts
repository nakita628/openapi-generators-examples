import { Hono } from 'hono'
import { postDisassociateWebsiteCertificateAuthorityHandler } from '../routes'

export const disassociateWebsiteCertificateAuthorityHandler = new Hono().post(
  '/disassociateWebsiteCertificateAuthority',
  postDisassociateWebsiteCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
