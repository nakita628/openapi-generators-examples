import { Hono } from 'hono'
import { getInfo0JsonHandler } from '../routes'

export const info0JsonHandler = new Hono().get(
  '/info.0.json',
  getInfo0JsonHandler(async (c) => { throw new Error('Not implemented') }),
)
