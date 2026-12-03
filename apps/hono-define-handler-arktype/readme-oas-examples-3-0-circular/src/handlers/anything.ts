import { Hono } from 'hono'
import { getAnythingHandler } from '../routes'

export const anythingHandler = new Hono().get(
  '/anything',
  getAnythingHandler(async (c) => { throw new Error('Not implemented') }),
)
