import { Hono } from 'hono'
import { getMamaHandler } from '../routes'

export const mamaHandler = new Hono().get(
  '/mama',
  getMamaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
