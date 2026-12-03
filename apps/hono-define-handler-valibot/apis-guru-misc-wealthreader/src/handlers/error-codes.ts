import { Hono } from 'hono'
import { getErrorCodesHandler } from '../routes'

export const errorCodesHandler = new Hono().get(
  '/error-codes',
  getErrorCodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
