import { Hono } from 'hono'
import { getStandardFormatHandler } from '../routes'

export const standardHandler = new Hono().get(
  '/standard/:format',
  getStandardFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
