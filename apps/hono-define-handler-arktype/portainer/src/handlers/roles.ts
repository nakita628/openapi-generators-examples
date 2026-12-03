import { Hono } from 'hono'
import { getRolesHandler } from '../routes'

export const rolesHandler = new Hono().get(
  '/roles',
  getRolesHandler(async (c) => { throw new Error('Not implemented') }),
)
