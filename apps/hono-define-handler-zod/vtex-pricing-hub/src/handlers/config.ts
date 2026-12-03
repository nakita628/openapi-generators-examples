import { Hono } from 'hono'
import { putConfigHandler } from '../routes'

export const configHandler = new Hono().put(
  '/config',
  putConfigHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
