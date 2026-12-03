import { Hono } from 'hono'
import {
  getAuthenticationProvidersHandler,
  postAuthenticationProvidersHandler,
  getAuthenticationProvidersIdHandler,
  deleteAuthenticationProvidersIdHandler,
  patchAuthenticationProvidersIdHandler,
} from '../routes'

export const authenticationProvidersHandler = new Hono()
  .get(
    '/authentication_providers',
    getAuthenticationProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authentication_providers',
    postAuthenticationProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authentication_providers/:id',
    getAuthenticationProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authentication_providers/:id',
    deleteAuthenticationProvidersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authentication_providers/:id',
    patchAuthenticationProvidersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
