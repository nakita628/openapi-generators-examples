import { Hono } from 'hono'
import { getOauthHandler } from '../routes'

export const oauthHandler = new Hono().get(
  '/oauth',
  getOauthHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
