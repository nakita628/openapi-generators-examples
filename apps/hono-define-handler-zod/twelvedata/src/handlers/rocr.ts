import { Hono } from 'hono'
import { getRocrHandler } from '../routes'

export const rocrHandler = new Hono().get(
  '/rocr',
  getRocrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
