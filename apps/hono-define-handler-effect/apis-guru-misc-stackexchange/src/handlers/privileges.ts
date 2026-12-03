import { Hono } from 'hono'
import { getPrivilegesHandler } from '../routes'

export const privilegesHandler = new Hono().get(
  '/privileges',
  getPrivilegesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
