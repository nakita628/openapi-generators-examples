import { Hono } from 'hono'
import {
  getPermissionPermissionIdHandler,
  putPermissionPermissionIdHandler,
  deletePermissionPermissionIdHandler,
  patchPermissionPermissionIdHandler,
  getPermissionPermissionIdTagTagIdHandler,
  putPermissionPermissionIdTagTagIdHandler,
  deletePermissionPermissionIdTagTagIdHandler,
  getPermissionPermissionIdTagsHandler,
} from '../routes'

export const permissionHandler = new Hono()
  .get(
    '/Permission/:PermissionId',
    getPermissionPermissionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Permission/:PermissionId',
    putPermissionPermissionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Permission/:PermissionId',
    deletePermissionPermissionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/Permission/:PermissionId',
    patchPermissionPermissionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Permission/:PermissionId/Tag/:TagId',
    getPermissionPermissionIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/Permission/:PermissionId/Tag/:TagId',
    putPermissionPermissionIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Permission/:PermissionId/Tag/:TagId',
    deletePermissionPermissionIdTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Permission/:PermissionId/Tags',
    getPermissionPermissionIdTagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
