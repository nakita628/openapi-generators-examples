import { Hono } from 'hono'
import { postDrvlcCertificateHandler } from '../routes'

export const drvlcHandler = new Hono().post(
  '/drvlc/certificate',
  postDrvlcCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
