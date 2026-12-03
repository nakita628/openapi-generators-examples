import { Hono } from 'hono'
import { postCemstCertificateHandler } from '../routes'

export const cemstHandler = new Hono().post(
  '/cemst/certificate',
  postCemstCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
