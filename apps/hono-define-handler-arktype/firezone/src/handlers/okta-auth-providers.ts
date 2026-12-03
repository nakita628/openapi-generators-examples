import { Hono } from 'hono'
import { getOktaAuthProvidersHandler, getOktaAuthProvidersIdHandler } from '../routes'

export const oktaAuthProvidersHandler = new Hono()
  .get(
    '/okta_auth_providers',
    getOktaAuthProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/okta_auth_providers/:id',
    getOktaAuthProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
