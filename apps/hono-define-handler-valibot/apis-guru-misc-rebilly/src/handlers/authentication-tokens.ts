import { Hono } from 'hono'
import {
  getAuthenticationTokensHandler,
  postAuthenticationTokensHandler,
  getAuthenticationTokensTokenHandler,
  deleteAuthenticationTokensTokenHandler,
  postAuthenticationTokensTokenExchangeHandler,
} from '../routes'

export const authenticationTokensHandler = new Hono()
  .get(
    '/authentication-tokens',
    getAuthenticationTokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authentication-tokens',
    postAuthenticationTokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authentication-tokens/:token',
    getAuthenticationTokensTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authentication-tokens/:token',
    deleteAuthenticationTokensTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authentication-tokens/:token/exchange',
    postAuthenticationTokensTokenExchangeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
