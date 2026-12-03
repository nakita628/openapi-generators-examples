import { Hono } from 'hono'
import { postMalcsCertificateHandler } from '../routes'

export const malcsHandler = new Hono().post(
  '/malcs/certificate',
  postMalcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
