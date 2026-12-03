import { Hono } from 'hono'
import {
  postLinkTokenCreateHandler,
  postLinkTokenGetHandler,
  postLinkOauthCorrelationIdExchangeHandler,
} from '../routes'

export const linkHandler = new Hono()
  .post(
    '/link/token/create',
    postLinkTokenCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/link/token/get',
    postLinkTokenGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/link/oauth/correlation_id/exchange',
    postLinkOauthCorrelationIdExchangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
