import { Hono } from 'hono'
import { getSystemHandler } from '../routes'

export const systemHandler = new Hono().get(
  '/system',
  getSystemHandler(async (c) => { throw new Error('Not implemented') }),
)
