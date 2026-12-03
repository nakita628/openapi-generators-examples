import { Hono } from 'hono'
import {
  getAdminClientsHandler,
  postAdminClientsHandler,
  getAdminClientsIdHandler,
  putAdminClientsIdHandler,
  deleteAdminClientsIdHandler,
  patchAdminClientsIdHandler,
  putAdminClientsIdLifespansHandler,
  postAdminClientsIdSecretsRotateHandler,
  deleteAdminClientsIdSecretsRotateHandler,
  getAdminKeysSetHandler,
  putAdminKeysSetHandler,
  postAdminKeysSetHandler,
  deleteAdminKeysSetHandler,
  getAdminKeysSetKidHandler,
  putAdminKeysSetKidHandler,
  deleteAdminKeysSetKidHandler,
  getAdminOauth2AuthRequestsConsentHandler,
  putAdminOauth2AuthRequestsConsentAcceptHandler,
  putAdminOauth2AuthRequestsConsentRejectHandler,
  putAdminOauth2AuthRequestsDeviceAcceptHandler,
  getAdminOauth2AuthRequestsLoginHandler,
  putAdminOauth2AuthRequestsLoginAcceptHandler,
  putAdminOauth2AuthRequestsLoginRejectHandler,
  getAdminOauth2AuthRequestsLogoutHandler,
  putAdminOauth2AuthRequestsLogoutAcceptHandler,
  putAdminOauth2AuthRequestsLogoutRejectHandler,
  getAdminOauth2AuthSessionsConsentHandler,
  deleteAdminOauth2AuthSessionsConsentHandler,
  deleteAdminOauth2AuthSessionsLoginHandler,
  postAdminOauth2IntrospectHandler,
  deleteAdminOauth2TokensHandler,
  getAdminTrustGrantsJwtBearerIssuersHandler,
  postAdminTrustGrantsJwtBearerIssuersHandler,
  getAdminTrustGrantsJwtBearerIssuersIdHandler,
  deleteAdminTrustGrantsJwtBearerIssuersIdHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/clients',
    getAdminClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/clients',
    postAdminClientsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/clients/:id',
    getAdminClientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/clients/:id',
    putAdminClientsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/clients/:id',
    deleteAdminClientsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/clients/:id',
    patchAdminClientsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/clients/:id/lifespans',
    putAdminClientsIdLifespansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/clients/:id/secrets/rotate',
    postAdminClientsIdSecretsRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/clients/:id/secrets/rotate',
    deleteAdminClientsIdSecretsRotateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/keys/:set',
    getAdminKeysSetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/keys/:set',
    putAdminKeysSetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/keys/:set',
    postAdminKeysSetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/keys/:set',
    deleteAdminKeysSetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/keys/:set/:kid',
    getAdminKeysSetKidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/keys/:set/:kid',
    putAdminKeysSetKidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/keys/:set/:kid',
    deleteAdminKeysSetKidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/oauth2/auth/requests/consent',
    getAdminOauth2AuthRequestsConsentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/consent/accept',
    putAdminOauth2AuthRequestsConsentAcceptHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/consent/reject',
    putAdminOauth2AuthRequestsConsentRejectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/device/accept',
    putAdminOauth2AuthRequestsDeviceAcceptHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/oauth2/auth/requests/login',
    getAdminOauth2AuthRequestsLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/login/accept',
    putAdminOauth2AuthRequestsLoginAcceptHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/login/reject',
    putAdminOauth2AuthRequestsLoginRejectHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/oauth2/auth/requests/logout',
    getAdminOauth2AuthRequestsLogoutHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/logout/accept',
    putAdminOauth2AuthRequestsLogoutAcceptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/oauth2/auth/requests/logout/reject',
    putAdminOauth2AuthRequestsLogoutRejectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/oauth2/auth/sessions/consent',
    getAdminOauth2AuthSessionsConsentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/oauth2/auth/sessions/consent',
    deleteAdminOauth2AuthSessionsConsentHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/oauth2/auth/sessions/login',
    deleteAdminOauth2AuthSessionsLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/oauth2/introspect',
    postAdminOauth2IntrospectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/oauth2/tokens',
    deleteAdminOauth2TokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers',
    getAdminTrustGrantsJwtBearerIssuersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/trust/grants/jwt-bearer/issuers',
    postAdminTrustGrantsJwtBearerIssuersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    getAdminTrustGrantsJwtBearerIssuersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/trust/grants/jwt-bearer/issuers/:id',
    deleteAdminTrustGrantsJwtBearerIssuersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
