import { Hono } from 'hono'
import { postOauthClientsInfoHandler } from '../routes'

export const oauthClientsInfoHandler = new Hono().post(
  '/oauthClients.info',
  postOauthClientsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
