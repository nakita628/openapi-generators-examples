import { Hono } from 'hono'
import { getGenerateSecuredApiKeyHandler } from '../routes'

export const generateSecuredApiKeyHandler = new Hono().get(
  '/generateSecuredApiKey',
  getGenerateSecuredApiKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
