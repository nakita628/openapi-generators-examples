import { Hono } from 'hono'
import { postDpicrCertificateHandler } from '../routes'

export const dpicrHandler = new Hono().post(
  '/dpicr/certificate',
  postDpicrCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
