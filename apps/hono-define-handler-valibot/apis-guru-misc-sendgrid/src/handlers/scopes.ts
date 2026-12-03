import { Hono } from 'hono'
import {
  getScopesHandler,
  getScopesRequestsHandler,
  deleteScopesRequestsRequestIdHandler,
  patchScopesRequestsRequestIdApproveHandler,
} from '../routes'

export const scopesHandler = new Hono()
  .get(
    '/scopes',
    getScopesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/scopes/requests',
    getScopesRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/scopes/requests/:request_id',
    deleteScopesRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/scopes/requests/:request_id/approve',
    patchScopesRequestsRequestIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
