import { Hono } from 'hono'
import { getCertificatesByCaCaCertificateIdHandler } from '../routes'

export const certificatesByCaHandler = new Hono().get(
  '/certificates-by-ca/:caCertificateId',
  getCertificatesByCaCaCertificateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
