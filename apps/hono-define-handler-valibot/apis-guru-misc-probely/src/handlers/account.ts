import { Hono } from 'hono'
import { getAccountIndexHandler } from '../routes'

export const accountHandler = new Hono().get(
  '/account/',
  getAccountIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
