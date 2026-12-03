import { Hono } from 'hono'
import { postParseHandler } from '../routes'

export const parseHandler = new Hono().post(
  '/parse',
  postParseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
