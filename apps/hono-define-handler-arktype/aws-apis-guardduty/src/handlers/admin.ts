import { Hono } from 'hono'
import { postAdminDisableHandler, postAdminEnableHandler, getAdminHandler } from '../routes'

export const adminHandler = new Hono()
  .post(
    '/admin/disable',
    postAdminDisableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/enable',
    postAdminEnableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin',
    getAdminHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
