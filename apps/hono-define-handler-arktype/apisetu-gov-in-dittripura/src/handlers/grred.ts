import { Hono } from 'hono'
import { postGrredCertificateHandler } from '../routes'

export const grredHandler = new Hono().post(
  '/grred/certificate',
  postGrredCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
