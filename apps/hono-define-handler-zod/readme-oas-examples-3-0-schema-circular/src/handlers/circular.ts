import { Hono } from 'hono'
import { putCircularHandler } from '../routes'

export const circularHandler = new Hono().put(
  '/circular',
  putCircularHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)
