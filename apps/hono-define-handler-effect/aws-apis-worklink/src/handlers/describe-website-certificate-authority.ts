import { Hono } from 'hono'
import { postDescribeWebsiteCertificateAuthorityHandler } from '../routes'

export const describeWebsiteCertificateAuthorityHandler = new Hono().post(
  '/describeWebsiteCertificateAuthority',
  postDescribeWebsiteCertificateAuthorityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
