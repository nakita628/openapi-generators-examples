import { Hono } from 'hono'
import {
  getApiLicenseManagerSitePvtLoginsListPagedHandler,
  getApiLicenseManagerSitePvtRolesListPagedHandler,
  postApiLicenseManagerUsersHandler,
  getApiLicenseManagerUsersUserIdHandler,
  getApiLicenseManagerUsersUserIdRolesHandler,
  putApiLicenseManagerUsersUserIdRolesHandler,
  deleteApiLicenseManagerUsersUserIdRolesRoleIdHandler,
  getApiVlmAccountHandler,
  getApiVlmAccountStoresHandler,
  getApiVlmAppkeysHandler,
  postApiVlmAppkeysHandler,
  putApiVlmAppkeysIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/license-manager/site/pvt/logins/list/paged',
    getApiLicenseManagerSitePvtLoginsListPagedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/license-manager/site/pvt/roles/list/paged',
    getApiLicenseManagerSitePvtRolesListPagedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/license-manager/users',
    postApiLicenseManagerUsersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/license-manager/users/:userId',
    getApiLicenseManagerUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/license-manager/users/:userId/roles',
    getApiLicenseManagerUsersUserIdRolesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/license-manager/users/:userId/roles',
    putApiLicenseManagerUsersUserIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/license-manager/users/:userId/roles/:roleId',
    deleteApiLicenseManagerUsersUserIdRolesRoleIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/vlm/account',
    getApiVlmAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/vlm/account/stores',
    getApiVlmAccountStoresHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/vlm/appkeys',
    getApiVlmAppkeysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/vlm/appkeys',
    postApiVlmAppkeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/vlm/appkeys/:id',
    putApiVlmAppkeysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
