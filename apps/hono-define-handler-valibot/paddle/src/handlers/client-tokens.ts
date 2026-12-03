import { Hono } from 'hono'
import {
  getClientTokensHandler,
  postClientTokensHandler,
  getClientTokensClientTokenIdHandler,
  patchClientTokensClientTokenIdHandler,
} from '../routes'

export const clientTokensHandler = new Hono()
  .get(
    '/client-tokens',
    getClientTokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/client-tokens',
    postClientTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/client-tokens/:client_token_id',
    getClientTokensClientTokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/client-tokens/:client_token_id',
    patchClientTokensClientTokenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
