import { Hono } from 'hono'
import { postOauthClientsUpdateHandler } from '../routes'

export const oauthClientsUpdateHandler = new Hono().post(
  '/oauthClients.update',
  postOauthClientsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
