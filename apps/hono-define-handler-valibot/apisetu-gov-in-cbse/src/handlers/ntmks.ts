import { Hono } from 'hono'
import { postNtmksCertificateHandler } from '../routes'

export const ntmksHandler = new Hono().post(
  '/ntmks/certificate',
  postNtmksCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
