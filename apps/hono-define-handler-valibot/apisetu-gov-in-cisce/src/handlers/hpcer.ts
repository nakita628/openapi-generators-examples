import { Hono } from 'hono'
import { postHpcerCertificateHandler } from '../routes'

export const hpcerHandler = new Hono().post(
  '/hpcer/certificate',
  postHpcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
