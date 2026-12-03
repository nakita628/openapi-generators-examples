import { Hono } from 'hono'
import { getNamesIndexHandler } from '../routes'

export const namesHandler = new Hono().get(
  '/names/',
  getNamesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
