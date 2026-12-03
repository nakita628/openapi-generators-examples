import { Hono } from 'hono'
import { postRequestApiKeyHandler } from '../routes'

export const requestApiKeyHandler = new Hono().post(
  '/requestApiKey',
  postRequestApiKeyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
