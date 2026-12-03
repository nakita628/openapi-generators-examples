import { Hono } from 'hono'
import { postArmtwCertificateHandler } from '../routes'

export const armtwHandler = new Hono().post(
  '/armtw/certificate',
  postArmtwCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
