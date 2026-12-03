import { Hono } from 'hono'
import { postFslcsCertificateHandler } from '../routes'

export const fslcsHandler = new Hono().post(
  '/fslcs/certificate',
  postFslcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
