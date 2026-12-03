import { Hono } from 'hono'
import { getCertificateTypeHandler } from '../routes'

export const certificateHandler = new Hono().get(
  '/certificate/:type',
  getCertificateTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
