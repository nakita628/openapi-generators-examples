import { Hono } from 'hono'
import { postOauthClientsListHandler } from '../routes'

export const oauthClientsListHandler = new Hono().post(
  '/oauthClients.list',
  postOauthClientsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
