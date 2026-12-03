import { Hono } from 'hono'
import { postCheckHandler } from '../routes'

export const checkHandler = new Hono().post(
  '/check',
  postCheckHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
