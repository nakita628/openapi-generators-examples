import { Hono } from 'hono'
import {
  postAdminGenerateLinkHandler,
  getAdminAuditHandler,
  getAdminUsersHandler,
  getAdminUsersUserIdHandler,
  putAdminUsersUserIdHandler,
  deleteAdminUsersUserIdHandler,
  getAdminUsersUserIdFactorsHandler,
  putAdminUsersUserIdFactorsFactorIdHandler,
  deleteAdminUsersUserIdFactorsFactorIdHandler,
  getAdminSsoProvidersHandler,
  postAdminSsoProvidersHandler,
  getAdminSsoProvidersSsoProviderIdHandler,
  putAdminSsoProvidersSsoProviderIdHandler,
  deleteAdminSsoProvidersSsoProviderIdHandler,
  getAdminOauthClientsHandler,
  postAdminOauthClientsHandler,
  getAdminOauthClientsClientIdHandler,
  putAdminOauthClientsClientIdHandler,
  deleteAdminOauthClientsClientIdHandler,
  postAdminOauthClientsClientIdRegenerateSecretHandler,
  getAdminCustomProvidersHandler,
  postAdminCustomProvidersHandler,
  getAdminCustomProvidersIdentifierHandler,
  putAdminCustomProvidersIdentifierHandler,
  deleteAdminCustomProvidersIdentifierHandler,
} from '../routes'

export const adminHandler = new Hono()
  .post(
    '/admin/generate_link',
    postAdminGenerateLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/audit',
    getAdminAuditHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users',
    getAdminUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:userId',
    getAdminUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:userId',
    putAdminUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:userId',
    deleteAdminUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/users/:userId/factors',
    getAdminUsersUserIdFactorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/users/:userId/factors/:factorId',
    putAdminUsersUserIdFactorsFactorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/users/:userId/factors/:factorId',
    deleteAdminUsersUserIdFactorsFactorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sso/providers',
    getAdminSsoProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/sso/providers',
    postAdminSsoProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sso/providers/:ssoProviderId',
    getAdminSsoProvidersSsoProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/sso/providers/:ssoProviderId',
    putAdminSsoProvidersSsoProviderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/sso/providers/:ssoProviderId',
    deleteAdminSsoProvidersSsoProviderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/oauth/clients',
    getAdminOauthClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/oauth/clients',
    postAdminOauthClientsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/oauth/clients/:client_id',
    getAdminOauthClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth/clients/:client_id',
    putAdminOauthClientsClientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/oauth/clients/:client_id',
    deleteAdminOauthClientsClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/oauth/clients/:client_id/regenerate_secret',
    postAdminOauthClientsClientIdRegenerateSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/custom-providers',
    getAdminCustomProvidersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/custom-providers',
    postAdminCustomProvidersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/custom-providers/:identifier',
    getAdminCustomProvidersIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/custom-providers/:identifier',
    putAdminCustomProvidersIdentifierHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/custom-providers/:identifier',
    deleteAdminCustomProvidersIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
