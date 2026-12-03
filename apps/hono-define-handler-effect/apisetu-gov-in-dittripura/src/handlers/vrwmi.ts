import { Hono } from 'hono'
import { postVrwmiCertificateHandler } from '../routes'

export const vrwmiHandler = new Hono().post(
  '/vrwmi/certificate',
  postVrwmiCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
