import { Hono } from 'hono'
import { postClassifyHandler } from '../routes'

export const classifyHandler = new Hono().post(
  '/classify',
  postClassifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
