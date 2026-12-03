import { Hono } from 'hono'
import { getRolesHandler, postRolesHandler, deleteRolesNameHandler } from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:name',
    deleteRolesNameHandler(async (c) => { throw new Error('Not implemented') }),
  )
