import { Hono } from 'hono'
import { getLinearregHandler } from '../routes'

export const linearregHandler = new Hono().get(
  '/linearreg',
  getLinearregHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
