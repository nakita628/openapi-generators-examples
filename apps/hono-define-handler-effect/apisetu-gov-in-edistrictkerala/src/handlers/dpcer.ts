import { Hono } from 'hono'
import { postDpcerCertificateHandler } from '../routes'

export const dpcerHandler = new Hono().post(
  '/dpcer/certificate',
  postDpcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
