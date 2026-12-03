import { Hono } from 'hono'
import { getPlusDmHandler } from '../routes'

export const plusDmHandler = new Hono().get(
  '/plus_dm',
  getPlusDmHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
