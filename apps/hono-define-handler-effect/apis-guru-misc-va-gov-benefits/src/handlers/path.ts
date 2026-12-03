import { Hono } from 'hono'
import { putPathHandler } from '../routes'

export const pathHandler = new Hono().put(
  '/path',
  putPathHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
