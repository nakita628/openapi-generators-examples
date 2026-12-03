import { Hono } from 'hono'
import { deleteApiKeysIdHandler } from '../routes'

export const apiKeysHandler = new Hono().delete(
  '/api-keys/:id',
  deleteApiKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
