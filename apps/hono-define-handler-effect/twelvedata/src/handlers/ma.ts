import { Hono } from 'hono'
import { getMaHandler } from '../routes'

export const maHandler = new Hono().get(
  '/ma',
  getMaHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
