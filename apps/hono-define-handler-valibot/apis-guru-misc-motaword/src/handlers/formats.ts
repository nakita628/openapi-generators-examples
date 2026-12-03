import { Hono } from 'hono'
import { getFormatsHandler } from '../routes'

export const formatsHandler = new Hono().get(
  '/formats',
  getFormatsHandler(async (c) => { throw new Error('Not implemented') }),
)
