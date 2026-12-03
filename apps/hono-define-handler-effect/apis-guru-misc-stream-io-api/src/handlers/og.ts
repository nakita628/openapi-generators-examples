import { Hono } from 'hono'
import { getOgHandler } from '../routes'

export const ogHandler = new Hono().get(
  '/og',
  getOgHandler(async (c) => { throw new Error('Not implemented') }),
)
