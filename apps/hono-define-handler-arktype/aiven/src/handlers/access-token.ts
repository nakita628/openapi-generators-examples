import { Hono } from 'hono'
import {
  getAccessTokenHandler,
  postAccessTokenHandler,
  putAccessTokenTokenPrefixHandler,
  deleteAccessTokenTokenPrefixHandler,
} from '../routes'

export const accessTokenHandler = new Hono()
  .get(
    '/access_token',
    getAccessTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/access_token',
    postAccessTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/access_token/:token_prefix',
    putAccessTokenTokenPrefixHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/access_token/:token_prefix',
    deleteAccessTokenTokenPrefixHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
