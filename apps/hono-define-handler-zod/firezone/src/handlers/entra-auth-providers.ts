import { Hono } from 'hono'
import { getEntraAuthProvidersHandler, getEntraAuthProvidersIdHandler } from '../routes'

export const entraAuthProvidersHandler = new Hono()
  .get(
    '/entra_auth_providers',
    getEntraAuthProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/entra_auth_providers/:id',
    getEntraAuthProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
