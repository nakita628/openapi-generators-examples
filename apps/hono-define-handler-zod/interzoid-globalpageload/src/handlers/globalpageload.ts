import { Hono } from 'hono'
import { getGlobalpageloadHandler } from '../routes'

export const globalpageloadHandler = new Hono().get(
  '/globalpageload',
  getGlobalpageloadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
