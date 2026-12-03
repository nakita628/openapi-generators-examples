import { Hono } from 'hono'
import { getAuthHandler } from '../routes'

export const authHandler = new Hono().get(
  '/auth',
  getAuthHandler(async (c) => { throw new Error('Not implemented') }),
)
