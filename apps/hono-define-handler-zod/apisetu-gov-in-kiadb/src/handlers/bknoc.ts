import { Hono } from 'hono'
import { postBknocCertificateHandler } from '../routes'

export const bknocHandler = new Hono().post(
  '/bknoc/certificate',
  postBknocCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
