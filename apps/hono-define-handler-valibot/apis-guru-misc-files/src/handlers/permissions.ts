import { Hono } from 'hono'
import {
  getPermissionsHandler,
  postPermissionsHandler,
  deletePermissionsIdHandler,
} from '../routes'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    getPermissionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/permissions',
    postPermissionsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/permissions/:id',
    deletePermissionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
