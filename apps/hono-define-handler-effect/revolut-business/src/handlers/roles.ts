import { Hono } from 'hono'
import { getRolesHandler } from '../routes'

export const rolesHandler = new Hono().get(
  '/roles',
  getRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
