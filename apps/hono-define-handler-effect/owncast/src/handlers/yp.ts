import { Hono } from 'hono'
import { getYpHandler } from '../routes'

export const ypHandler = new Hono().get(
  '/yp',
  getYpHandler(async (c) => { throw new Error('Not implemented') }),
)
