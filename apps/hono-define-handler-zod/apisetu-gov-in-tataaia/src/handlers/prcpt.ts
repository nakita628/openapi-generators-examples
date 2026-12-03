import { Hono } from 'hono'
import { postPrcptCertificateHandler } from '../routes'

export const prcptHandler = new Hono().post(
  '/prcpt/certificate',
  postPrcptCertificateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
