import { Hono } from 'hono'
import { getOsBrowsersHandler } from '../routes'

export const osBrowsersHandler = new Hono().get(
  '/os-browsers',
  getOsBrowsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
