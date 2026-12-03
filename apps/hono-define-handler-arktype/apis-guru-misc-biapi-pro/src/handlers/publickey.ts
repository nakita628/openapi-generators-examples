import { Hono } from 'hono'
import { getPublickeyHandler } from '../routes'

export const publickeyHandler = new Hono().get(
  '/publickey',
  getPublickeyHandler(async (c) => { throw new Error('Not implemented') }),
)
