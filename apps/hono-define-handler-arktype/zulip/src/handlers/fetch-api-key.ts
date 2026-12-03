import { Hono } from 'hono'
import { postFetchApiKeyHandler } from '../routes'

export const fetchApiKeyHandler = new Hono().post(
  '/fetch_api_key',
  postFetchApiKeyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
