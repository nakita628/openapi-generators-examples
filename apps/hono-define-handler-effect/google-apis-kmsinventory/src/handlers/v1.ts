import { Hono } from 'hono'
import {
  getV1NameProtectedResourcesSummaryHandler,
  getV1ParentCryptoKeysHandler,
  getV1ScopeProtectedResourcesSearchHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name/protectedResourcesSummary',
    getV1NameProtectedResourcesSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/cryptoKeys',
    getV1ParentCryptoKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:scope/protectedResources:search',
    getV1ScopeProtectedResourcesSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
