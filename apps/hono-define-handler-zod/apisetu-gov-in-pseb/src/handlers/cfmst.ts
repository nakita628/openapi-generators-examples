import { Hono } from 'hono'
import { postCfmstCertificateHandler } from '../routes'

export const cfmstHandler = new Hono().post(
  '/cfmst/certificate',
  postCfmstCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
