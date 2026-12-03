import { Hono } from 'hono'
import { postJwtFetchApiKeyHandler } from '../routes'

export const jwtHandler = new Hono().post(
  '/jwt/fetch_api_key',
  postJwtFetchApiKeyHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
