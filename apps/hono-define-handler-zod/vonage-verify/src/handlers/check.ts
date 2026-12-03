import { Hono } from 'hono'
import { postCheckFormatHandler } from '../routes'

export const checkHandler = new Hono().post(
  '/check/:format',
  postCheckFormatHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
)
