import { Hono } from 'hono'
import { getGetemailinfoHandler } from '../routes'

export const getemailinfoHandler = new Hono().get(
  '/getemailinfo',
  getGetemailinfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
