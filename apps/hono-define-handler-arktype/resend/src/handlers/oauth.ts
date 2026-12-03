import { Hono } from 'hono'
import { getOauthGrantsHandler, deleteOauthGrantsOauthGrantIdHandler } from '../routes'

export const oauthHandler = new Hono()
  .get(
    '/oauth/grants',
    getOauthGrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth/grants/:oauth_grant_id',
    deleteOauthGrantsOauthGrantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
