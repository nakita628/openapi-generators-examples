import { Hono } from 'hono'
import { postOauthClientsDeleteHandler } from '../routes'

export const oauthClientsDeleteHandler = new Hono().post(
  '/oauthClients.delete',
  postOauthClientsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
