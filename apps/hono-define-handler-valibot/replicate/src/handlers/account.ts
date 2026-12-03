import { Hono } from 'hono'
import { getAccountHandler } from '../routes'

export const accountHandler = new Hono().get(
  '/account',
  getAccountHandler(async (c) => { throw new Error('Not implemented') }),
)
