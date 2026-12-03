import { Hono } from 'hono'
import { getMultHandler } from '../routes'

export const multHandler = new Hono().get(
  '/mult',
  getMultHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
