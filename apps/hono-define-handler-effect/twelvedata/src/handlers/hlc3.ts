import { Hono } from 'hono'
import { getHlc3Handler } from '../routes'

export const hlc3Handler = new Hono().get(
  '/hlc3',
  getHlc3Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
