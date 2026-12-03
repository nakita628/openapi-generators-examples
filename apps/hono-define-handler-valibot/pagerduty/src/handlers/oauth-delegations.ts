import { Hono } from 'hono'
import {
  deleteOauthDelegationsHandler,
  getOauthDelegationsRevocationRequestsStatusHandler,
} from '../routes'

export const oauthDelegationsHandler = new Hono()
  .delete(
    '/oauth_delegations',
    deleteOauthDelegationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth_delegations/revocation_requests/status',
    getOauthDelegationsRevocationRequestsStatusHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
