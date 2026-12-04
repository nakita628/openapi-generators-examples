import { Hono } from 'hono'
import {
  getRolesHandler,
  postRolesHandler,
  getRolesNameHandler,
  putRolesNameHandler,
  deleteRolesNameHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:name',
    getRolesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/roles/:name',
    putRolesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:name',
    deleteRolesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
