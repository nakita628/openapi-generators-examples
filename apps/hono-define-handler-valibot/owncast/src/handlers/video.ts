import { Hono } from 'hono'
import { getVideoVariantsHandler } from '../routes'

export const videoHandler = new Hono().get(
  '/video/variants',
  getVideoVariantsHandler(async (c) => { throw new Error('Not implemented') }),
)
