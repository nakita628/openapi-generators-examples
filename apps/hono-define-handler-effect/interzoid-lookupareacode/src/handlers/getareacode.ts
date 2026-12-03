import { Hono } from 'hono'
import { getGetareacodeHandler } from '../routes'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  getGetareacodeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
