import { Hono } from 'hono'
import { getJb2008Handler } from '../routes'

export const jb2008Handler = new Hono().get(
  '/jb2008',
  getJb2008Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
