import { Hono } from 'hono'
import {
  getAuthTokensHandler,
  postAuthTokensHandler,
  getAuthTokensTokenIdHandler,
  putAuthTokensTokenIdHandler,
  deleteAuthTokensTokenIdHandler,
} from '../routes'

export const authTokensHandler = new Hono()
  .get(
    '/auth-tokens',
    getAuthTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth-tokens',
    postAuthTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/auth-tokens/:tokenId',
    getAuthTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/auth-tokens/:tokenId',
    putAuthTokensTokenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth-tokens/:tokenId',
    deleteAuthTokensTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
