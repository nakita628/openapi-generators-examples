import { Hono } from 'hono'
import {
  getAccessTokensAccessTokensHandler,
  getAccessTokensAccessTokensInvalidateHandler,
} from '../routes'

export const accessTokensHandler = new Hono()
  .get(
    '/access-tokens/:accessTokens',
    getAccessTokensAccessTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/access-tokens/:accessTokens/invalidate',
    getAccessTokensAccessTokensInvalidateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
