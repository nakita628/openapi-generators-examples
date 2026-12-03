import { Hono } from 'hono'
import { postRacerCertificateHandler } from '../routes'

export const racerHandler = new Hono().post(
  '/racer/certificate',
  postRacerCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
