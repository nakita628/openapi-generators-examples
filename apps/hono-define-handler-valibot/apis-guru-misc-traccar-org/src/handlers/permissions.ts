import { Hono } from 'hono'
import { postPermissionsHandler, deletePermissionsHandler } from '../routes'

export const permissionsHandler = new Hono()
  .post(
    '/permissions',
    postPermissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/permissions',
    deletePermissionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
