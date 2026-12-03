import { Hono } from 'hono'
import { getBackdropsHandler } from '../routes'

export const backdropsHandler = new Hono().get(
  '/backdrops',
  getBackdropsHandler(async (c) => { throw new Error('Not implemented') }),
)
