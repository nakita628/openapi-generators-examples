import { Hono } from 'hono'
import {
  getAdminConfigurationHandler,
  patchAdminConfigurationHandler,
  getAdminHandler,
  postAdminHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/configuration',
    getAdminConfigurationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/configuration',
    patchAdminConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin',
    getAdminHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin',
    postAdminHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
