import { Hono } from 'hono'
import { getAbsoluteRedirectNHandler } from '../routes'

export const absoluteRedirectHandler = new Hono().get(
  '/absolute-redirect/:n',
  getAbsoluteRedirectNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
