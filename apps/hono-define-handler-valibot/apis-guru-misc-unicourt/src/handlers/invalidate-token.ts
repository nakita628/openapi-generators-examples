import { Hono } from 'hono'
import { putInvalidateTokenHandler } from '../routes'

export const invalidateTokenHandler = new Hono().put(
  '/invalidateToken',
  putInvalidateTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
