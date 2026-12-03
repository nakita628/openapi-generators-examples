import { Hono } from 'hono'
import { getIconPngHandler } from '../routes'

export const iconPngHandler = new Hono().get(
  '/icon.png',
  getIconPngHandler(async (c) => { throw new Error('Not implemented') }),
)
