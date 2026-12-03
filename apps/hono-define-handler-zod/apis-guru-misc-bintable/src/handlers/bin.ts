import { Hono } from 'hono'
import { getBinHandler } from '../routes'

export const binHandler = new Hono().get(
  '/:bin',
  getBinHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
