import { Hono } from 'hono'
import { postListWebsiteAuthorizationProvidersHandler } from '../routes'

export const listWebsiteAuthorizationProvidersHandler = new Hono().post(
  '/listWebsiteAuthorizationProviders',
  postListWebsiteAuthorizationProvidersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
