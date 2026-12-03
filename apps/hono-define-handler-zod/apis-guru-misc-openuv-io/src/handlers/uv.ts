import { Hono } from 'hono'
import { getUvHandler } from '../routes'

export const uvHandler = new Hono().get(
  '/uv',
  getUvHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
