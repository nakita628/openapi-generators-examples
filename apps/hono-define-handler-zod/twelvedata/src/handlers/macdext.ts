import { Hono } from 'hono'
import { getMacdextHandler } from '../routes'

export const macdextHandler = new Hono().get(
  '/macdext',
  getMacdextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
