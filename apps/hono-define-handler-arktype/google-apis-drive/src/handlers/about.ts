import { Hono } from 'hono'
import { getAboutHandler } from '../routes'

export const aboutHandler = new Hono().get(
  '/about',
  getAboutHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
