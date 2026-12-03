import { Hono } from 'hono'
import { postTokenizeHandler } from '../routes'

export const tokenizeHandler = new Hono().post(
  '/tokenize',
  postTokenizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
