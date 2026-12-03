import { Hono } from 'hono'
import {
  getAccountRolesIndexHandler,
  postAccountRolesIndexHandler,
  getAccountRolesIdIndexHandler,
  putAccountRolesIdIndexHandler,
  deleteAccountRolesIdIndexHandler,
  patchAccountRolesIdIndexHandler,
  postAccountRolesIdActivateIndexHandler,
  postAccountRolesIdNotifyIndexHandler,
  getAccountRolesIdTokenIndexHandler,
} from '../routes'

export const accountRolesHandler = new Hono()
  .get(
    '/account_roles/',
    getAccountRolesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_roles/',
    postAccountRolesIndexHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account_roles/:id/',
    getAccountRolesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account_roles/:id/',
    putAccountRolesIdIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/account_roles/:id/',
    deleteAccountRolesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/account_roles/:id/',
    patchAccountRolesIdIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_roles/:id/activate/',
    postAccountRolesIdActivateIndexHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_roles/:id/notify/',
    postAccountRolesIdNotifyIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account_roles/:id/token/',
    getAccountRolesIdTokenIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
