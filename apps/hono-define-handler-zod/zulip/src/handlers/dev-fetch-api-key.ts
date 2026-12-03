import { Hono } from 'hono'
import { postDevFetchApiKeyHandler } from '../routes'

export const devFetchApiKeyHandler = new Hono().post(
  '/dev_fetch_api_key',
  postDevFetchApiKeyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
