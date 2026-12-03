import { Hono } from 'hono'
import { getGetaddressmatchHandler } from '../routes'

export const getaddressmatchHandler = new Hono().get(
  '/getaddressmatch',
  getGetaddressmatchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
