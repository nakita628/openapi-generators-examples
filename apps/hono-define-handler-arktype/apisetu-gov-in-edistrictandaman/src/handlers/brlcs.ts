import { Hono } from 'hono'
import { postBrlcsCertificateHandler } from '../routes'

export const brlcsHandler = new Hono().post(
  '/brlcs/certificate',
  postBrlcsCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
