import { Hono } from 'hono'
import { deleteTokensHandler } from '../routes'

export const tokensHandler = new Hono().delete(
  '/tokens',
  deleteTokensHandler(async (c) => { throw new Error('Not implemented') }),
)
