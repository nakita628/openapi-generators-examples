import { Hono } from 'hono'
import { postInputRoutingsHandler } from '../routes'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
  postInputRoutingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
