import { Hono } from 'hono'
import { postPathHandler } from '../routes'

export const pathHandler = new Hono().post(
  '/path',
  postPathHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
