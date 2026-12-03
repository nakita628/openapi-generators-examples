import { Hono } from 'hono'
import { getSetClientApiKeyHandler } from '../routes'

export const setClientApiKeyHandler = new Hono().get(
  '/setClientApiKey',
  getSetClientApiKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
