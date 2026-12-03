import { Hono } from 'hono'
import {
  getClientRolesIndexHandler,
  postClientRolesIndexHandler,
  getClientRolesIdIndexHandler,
  putClientRolesIdIndexHandler,
  patchClientRolesIdIndexHandler,
  postClientRolesIdNotifyIndexHandler,
} from '../routes'

export const clientRolesHandler = new Hono()
  .get(
    '/client_roles/',
    getClientRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/client_roles/',
    postClientRolesIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/client_roles/:id/',
    getClientRolesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/client_roles/:id/',
    putClientRolesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/client_roles/:id/',
    patchClientRolesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/client_roles/:id/notify/',
    postClientRolesIdNotifyIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
