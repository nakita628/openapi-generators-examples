import { Hono } from 'hono'
import { getAgeusdInfoHandler } from '../routes'

export const ageusdHandler = new Hono().get(
  '/ageusd/info',
  getAgeusdInfoHandler(async (c) => { throw new Error('Not implemented') }),
)
