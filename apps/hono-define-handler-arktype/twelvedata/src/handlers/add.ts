import { Hono } from 'hono'
import { getAddHandler } from '../routes'

export const addHandler = new Hono().get(
  '/add',
  getAddHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
