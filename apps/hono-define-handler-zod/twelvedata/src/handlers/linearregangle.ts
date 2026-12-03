import { Hono } from 'hono'
import { getLinearregangleHandler } from '../routes'

export const linearregangleHandler = new Hono().get(
  '/linearregangle',
  getLinearregangleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
