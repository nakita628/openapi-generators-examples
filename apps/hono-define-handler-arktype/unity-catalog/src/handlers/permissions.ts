import { Hono } from 'hono'
import {
  getPermissionsSecurableTypeFullNameHandler,
  patchPermissionsSecurableTypeFullNameHandler,
} from '../routes'

export const permissionsHandler = new Hono()
  .get(
    '/permissions/:securable_type/:full_name',
    getPermissionsSecurableTypeFullNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/permissions/:securable_type/:full_name',
    patchPermissionsSecurableTypeFullNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
