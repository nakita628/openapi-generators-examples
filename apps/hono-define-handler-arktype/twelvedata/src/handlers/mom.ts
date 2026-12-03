import { Hono } from 'hono'
import { getMomHandler } from '../routes'

export const momHandler = new Hono().get(
  '/mom',
  getMomHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
