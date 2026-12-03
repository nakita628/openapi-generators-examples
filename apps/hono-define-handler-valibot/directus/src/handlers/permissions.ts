import { Hono } from 'hono'
import {
  getPermissionsHandler,
  postPermissionsHandler,
  deletePermissionsHandler,
  patchPermissionsHandler,
  getPermissionsMeHandler,
  getPermissionsIdHandler,
  deletePermissionsIdHandler,
  patchPermissionsIdHandler,
} from '../routes'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    getPermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/permissions',
    postPermissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/permissions',
    deletePermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/permissions',
    patchPermissionsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/permissions/me',
    getPermissionsMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/permissions/:id',
    getPermissionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/permissions/:id',
    deletePermissionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/permissions/:id',
    patchPermissionsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
