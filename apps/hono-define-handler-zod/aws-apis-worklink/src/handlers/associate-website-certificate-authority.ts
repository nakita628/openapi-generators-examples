import { Hono } from 'hono'
import { postAssociateWebsiteCertificateAuthorityHandler } from '../routes'

export const associateWebsiteCertificateAuthorityHandler = new Hono().post(
  '/associateWebsiteCertificateAuthority',
  postAssociateWebsiteCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
