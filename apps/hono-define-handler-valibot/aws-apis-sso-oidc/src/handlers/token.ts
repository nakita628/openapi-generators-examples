import { Hono } from 'hono'
import { postTokenHandler } from '../routes'

export const tokenHandler = new Hono().post(
  '/token',
  postTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
