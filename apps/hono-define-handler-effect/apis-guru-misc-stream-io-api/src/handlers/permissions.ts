import { Hono } from 'hono'
import { getPermissionsHandler, getPermissionsIdHandler } from '../routes'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    getPermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/permissions/:id',
    getPermissionsIdHandler(async (c) => { throw new Error('Not implemented') }),
  )
