import { Hono } from 'hono'
import { getMagazinesHandler } from '../routes'

export const magazinesHandler = new Hono().get(
  '/magazines',
  getMagazinesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
