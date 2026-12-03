import { Hono } from 'hono'
import { postRucerCertificateHandler } from '../routes'

export const rucerHandler = new Hono().post(
  '/rucer/certificate',
  postRucerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
