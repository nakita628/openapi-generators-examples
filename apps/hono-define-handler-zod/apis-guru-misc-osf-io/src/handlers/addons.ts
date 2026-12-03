import { Hono } from 'hono'
import { getAddonsIndexHandler } from '../routes'

export const addonsHandler = new Hono().get(
  '/addons/',
  getAddonsIndexHandler(async (c) => { throw new Error('Not implemented') }),
)
