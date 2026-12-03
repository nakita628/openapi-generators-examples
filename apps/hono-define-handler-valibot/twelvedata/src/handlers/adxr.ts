import { Hono } from 'hono'
import { getAdxrHandler } from '../routes'

export const adxrHandler = new Hono().get(
  '/adxr',
  getAdxrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
