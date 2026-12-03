import { Hono } from 'hono'
import { postCancelsHandler } from '../routes'

export const cancelsHandler = new Hono().post(
  '/cancels',
  postCancelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
