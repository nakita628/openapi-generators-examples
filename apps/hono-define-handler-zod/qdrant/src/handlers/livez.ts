import { Hono } from 'hono'
import { getLivezHandler } from '../routes'

export const livezHandler = new Hono().get(
  '/livez',
  getLivezHandler(async (c) => { throw new Error('Not implemented') }),
)
