import { Hono } from 'hono'
import { getAdditionsHandler } from '../routes'

export const additionsHandler = new Hono().get(
  '/additions',
  getAdditionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
