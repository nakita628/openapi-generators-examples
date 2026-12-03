import { Hono } from 'hono'
import { getAuthenticatorsHandler } from '../routes'

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  getAuthenticatorsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
