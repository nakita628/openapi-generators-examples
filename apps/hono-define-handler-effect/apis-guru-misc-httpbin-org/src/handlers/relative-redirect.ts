import { Hono } from 'hono'
import { getRelativeRedirectNHandler } from '../routes'

export const relativeRedirectHandler = new Hono().get(
  '/relative-redirect/:n',
  getRelativeRedirectNHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
