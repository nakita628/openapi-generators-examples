import { Hono } from 'hono'
import { getTagNameJsonHandler } from '../routes'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  getTagNameJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
