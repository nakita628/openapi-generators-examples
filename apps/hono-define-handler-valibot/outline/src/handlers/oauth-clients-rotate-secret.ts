import { Hono } from 'hono'
import { postOauthClientsRotateSecretHandler } from '../routes'

export const oauthClientsRotateSecretHandler = new Hono().post(
  '/oauthClients.rotate_secret',
  postOauthClientsRotateSecretHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
