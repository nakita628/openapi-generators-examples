import { Hono } from 'hono'
import { getPlusDiHandler } from '../routes'

export const plusDiHandler = new Hono().get(
  '/plus_di',
  getPlusDiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
