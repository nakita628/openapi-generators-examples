import { Hono } from 'hono'
import { getConvertHandler } from '../routes'

export const convertHandler = new Hono().get(
  '/convert',
  getConvertHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
