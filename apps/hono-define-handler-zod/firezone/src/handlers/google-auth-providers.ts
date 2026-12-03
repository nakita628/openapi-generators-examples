import { Hono } from 'hono'
import { getGoogleAuthProvidersHandler, getGoogleAuthProvidersIdHandler } from '../routes'

export const googleAuthProvidersHandler = new Hono()
  .get(
    '/google_auth_providers',
    getGoogleAuthProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/google_auth_providers/:id',
    getGoogleAuthProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
