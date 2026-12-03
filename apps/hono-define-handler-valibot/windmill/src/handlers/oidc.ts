import { Hono } from 'hono'
import { getOidcSigningStatusHandler } from '../routes'

export const oidcHandler = new Hono().get(
  '/oidc/signing_status',
  getOidcSigningStatusHandler(async (c) => { throw new Error('Not implemented') }),
)
