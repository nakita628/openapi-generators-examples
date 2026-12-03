import { Hono } from 'hono'
import { getAuthTestHandler } from '../routes'

export const authTestHandler = new Hono().get(
  '/auth.test',
  getAuthTestHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
