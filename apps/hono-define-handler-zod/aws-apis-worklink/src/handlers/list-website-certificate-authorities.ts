import { Hono } from 'hono'
import { postListWebsiteCertificateAuthoritiesHandler } from '../routes'

export const listWebsiteCertificateAuthoritiesHandler = new Hono().post(
  '/listWebsiteCertificateAuthorities',
  postListWebsiteCertificateAuthoritiesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
