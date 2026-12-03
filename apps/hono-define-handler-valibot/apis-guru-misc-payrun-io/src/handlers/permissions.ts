import { Hono } from 'hono'
import {
  getPermissionsHandler,
  postPermissionsHandler,
  getPermissionsTagTagIdHandler,
  getPermissionsTagsHandler,
} from '../routes'

export const permissionsHandler = new Hono()
  .get(
    '/Permissions',
    getPermissionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Permissions',
    postPermissionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Permissions/Tag/:TagId',
    getPermissionsTagTagIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Permissions/Tags',
    getPermissionsTagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
