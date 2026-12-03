import { Hono } from 'hono'
import {
  getRolesHandler,
  postRolesHandler,
  deleteRolesHandler,
  patchRolesHandler,
  getRolesIdHandler,
  deleteRolesIdHandler,
  patchRolesIdHandler,
} from '../routes'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    getRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/roles',
    postRolesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles',
    deleteRolesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roles',
    patchRolesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/roles/:id',
    getRolesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/roles/:id',
    deleteRolesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/roles/:id',
    patchRolesIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
