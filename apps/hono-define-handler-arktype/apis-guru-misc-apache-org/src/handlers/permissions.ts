import { Hono } from 'hono'
import { getPermissionsHandler } from '../routes'

export const permissionsHandler = new Hono().get(
  '/permissions',
  getPermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
