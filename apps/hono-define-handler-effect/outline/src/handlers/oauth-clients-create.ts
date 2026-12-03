import { Hono } from 'hono'
import { postOauthClientsCreateHandler } from '../routes'

export const oauthClientsCreateHandler = new Hono().post(
  '/oauthClients.create',
  postOauthClientsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
