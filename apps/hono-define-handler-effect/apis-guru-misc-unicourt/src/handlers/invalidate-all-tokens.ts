import { Hono } from 'hono'
import { putInvalidateAllTokensHandler } from '../routes'

export const invalidateAllTokensHandler = new Hono().put(
  '/invalidateAllTokens',
  putInvalidateAllTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
