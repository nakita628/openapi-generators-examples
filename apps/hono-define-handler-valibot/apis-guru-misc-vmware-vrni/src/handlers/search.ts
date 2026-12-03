import { Hono } from 'hono'
import { postSearchHandler } from '../routes'

export const searchHandler = new Hono().post(
  '/search',
  postSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
