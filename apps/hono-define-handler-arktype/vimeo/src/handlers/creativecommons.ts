import { Hono } from 'hono'
import { getCreativecommonsHandler } from '../routes'

export const creativecommonsHandler = new Hono().get(
  '/creativecommons',
  getCreativecommonsHandler(async (c) => { throw new Error('Not implemented') }),
)
