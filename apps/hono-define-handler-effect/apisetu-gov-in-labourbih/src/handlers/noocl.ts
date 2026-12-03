import { Hono } from 'hono'
import { postNooclCertificateHandler } from '../routes'

export const nooclHandler = new Hono().post(
  '/noocl/certificate',
  postNooclCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
