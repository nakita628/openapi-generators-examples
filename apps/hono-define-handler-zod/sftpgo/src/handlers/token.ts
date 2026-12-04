import { Hono } from 'hono'
import { getTokenHandler } from '../routes'

export const tokenHandler = new Hono().get(
  '/token',
  getTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
