import { Hono } from 'hono'
import { getExplorerHandler } from '../routes'

export const explorerHandler = new Hono().get(
  '/explorer',
  getExplorerHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
