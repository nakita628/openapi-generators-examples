import { Hono } from 'hono'
import { postMnrgaCertificateHandler } from '../routes'

export const mnrgaHandler = new Hono().post(
  '/mnrga/certificate',
  postMnrgaCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
