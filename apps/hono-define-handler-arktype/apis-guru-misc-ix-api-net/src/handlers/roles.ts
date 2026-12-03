import { Hono } from 'hono'
import { getRolesHandler, getRolesIdHandler } from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:id',
    getRolesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
