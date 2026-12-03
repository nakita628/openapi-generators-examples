import { Hono } from 'hono'
import { getCertificatesOutGoingHandler } from '../routes'

export const certificatesOutGoingHandler = new Hono().get(
  '/certificates-out-going',
  getCertificatesOutGoingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
