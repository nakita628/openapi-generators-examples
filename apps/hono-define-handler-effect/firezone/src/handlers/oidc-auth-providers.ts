import { Hono } from 'hono'
import { getOidcAuthProvidersHandler, getOidcAuthProvidersIdHandler } from '../routes'

export const oidcAuthProvidersHandler = new Hono()
  .get(
    '/oidc_auth_providers',
    getOidcAuthProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oidc_auth_providers/:id',
    getOidcAuthProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
