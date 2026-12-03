import { Hono } from 'hono'
import { getCacertificatesHandler } from '../routes'

export const cacertificatesHandler = new Hono().get(
  '/cacertificates',
  getCacertificatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
