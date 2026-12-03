import { Hono } from 'hono'
import { getX509AuthProviderHandler } from '../routes'

export const x509AuthProviderHandler = new Hono().get(
  '/x509_auth_provider',
  getX509AuthProviderHandler(async (c) => { throw new Error('Not implemented') }),
)
