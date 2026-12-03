import { Hono } from 'hono'
import { postAreaHandler } from '../routes'

export const areaHandler = new Hono().post(
  '/area',
  postAreaHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
