import { Hono } from 'hono'
import { getContentratingsHandler } from '../routes'

export const contentratingsHandler = new Hono().get(
  '/contentratings',
  getContentratingsHandler(async (c) => { throw new Error('Not implemented') }),
)
