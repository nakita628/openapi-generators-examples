import { Hono } from 'hono'
import { postFitcerCertificateHandler } from '../routes'

export const fitcerHandler = new Hono().post(
  '/fitcer/certificate',
  postFitcerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
