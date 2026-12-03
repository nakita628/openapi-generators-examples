import { Hono } from 'hono'
import { getEncodingUtf8Handler } from '../routes'

export const encodingHandler = new Hono().get(
  '/encoding/utf8',
  getEncodingUtf8Handler(async (c) => { throw new Error('Not implemented') }),
)
