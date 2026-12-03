import { Hono } from 'hono'
import { getWaitForApiKeyHandler } from '../routes'

export const waitForApiKeyHandler = new Hono().get(
  '/waitForApiKey',
  getWaitForApiKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
