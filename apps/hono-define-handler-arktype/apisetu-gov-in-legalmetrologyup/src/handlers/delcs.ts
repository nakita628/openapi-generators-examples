import { Hono } from 'hono'
import { postDelcsCertificateHandler } from '../routes'

export const delcsHandler = new Hono().post(
  '/delcs/certificate',
  postDelcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
