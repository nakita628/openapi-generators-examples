import { Hono } from 'hono'
import { getHtmlHandler } from '../routes'

export const htmlHandler = new Hono().get(
  '/html',
  getHtmlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
