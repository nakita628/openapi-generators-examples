import { Hono } from 'hono'
import { postNotQuiteCircularHandler } from '../routes'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  postNotQuiteCircularHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
