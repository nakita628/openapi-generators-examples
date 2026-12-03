import { Hono } from 'hono'
import { getBrotliHandler } from '../routes'

export const brotliHandler = new Hono().get(
  '/brotli',
  getBrotliHandler(async (c) => { throw new Error('Not implemented') }),
)
