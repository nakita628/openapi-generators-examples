import { Hono } from 'hono'
import {
  getTokensListScopesHandler,
  getTokensIntrospectHandler,
  postTokensAdminRelianceHandler,
} from '../routes'

export const tokensHandler = new Hono()
  .get(
    '/tokens/list/scopes',
    getTokensListScopesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/introspect',
    getTokensIntrospectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tokens/admin_reliance',
    postTokensAdminRelianceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
