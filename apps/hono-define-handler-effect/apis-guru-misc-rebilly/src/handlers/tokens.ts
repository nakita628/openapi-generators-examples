import { Hono } from 'hono'
import { getTokensHandler, postTokensHandler, getTokensTokenHandler } from '../routes'

export const tokensHandler = new Hono()
  .get(
    '/tokens',
    getTokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tokens',
    postTokensHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tokens/:token',
    getTokensTokenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
