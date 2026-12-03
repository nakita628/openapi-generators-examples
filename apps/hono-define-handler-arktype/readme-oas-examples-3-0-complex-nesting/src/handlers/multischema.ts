import { Hono } from 'hono'
import { postMultischemaOfEverythingHandler } from '../routes'

export const multischemaHandler = new Hono().post(
  '/multischema/of-everything',
  postMultischemaOfEverythingHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
