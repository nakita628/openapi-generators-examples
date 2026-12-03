import { Hono } from 'hono'
import {
  getAuthenticatorsAdminAllIndexHandler,
  getAuthenticatorsAdminDuoIndexHandler,
  postAuthenticatorsAdminDuoIndexHandler,
  getAuthenticatorsAdminDuoIdIndexHandler,
  putAuthenticatorsAdminDuoIdIndexHandler,
  deleteAuthenticatorsAdminDuoIdIndexHandler,
  patchAuthenticatorsAdminDuoIdIndexHandler,
  getAuthenticatorsAdminEmailIndexHandler,
  postAuthenticatorsAdminEmailIndexHandler,
  getAuthenticatorsAdminEmailIdIndexHandler,
  putAuthenticatorsAdminEmailIdIndexHandler,
  deleteAuthenticatorsAdminEmailIdIndexHandler,
  patchAuthenticatorsAdminEmailIdIndexHandler,
  getAuthenticatorsAdminEndpointIndexHandler,
  postAuthenticatorsAdminEndpointIndexHandler,
  getAuthenticatorsAdminEndpointUuidIndexHandler,
  putAuthenticatorsAdminEndpointUuidIndexHandler,
  deleteAuthenticatorsAdminEndpointUuidIndexHandler,
  patchAuthenticatorsAdminEndpointUuidIndexHandler,
  getAuthenticatorsAdminSmsIndexHandler,
  postAuthenticatorsAdminSmsIndexHandler,
  getAuthenticatorsAdminSmsIdIndexHandler,
  putAuthenticatorsAdminSmsIdIndexHandler,
  deleteAuthenticatorsAdminSmsIdIndexHandler,
  patchAuthenticatorsAdminSmsIdIndexHandler,
  getAuthenticatorsAdminStaticIndexHandler,
  postAuthenticatorsAdminStaticIndexHandler,
  getAuthenticatorsAdminStaticIdIndexHandler,
  putAuthenticatorsAdminStaticIdIndexHandler,
  deleteAuthenticatorsAdminStaticIdIndexHandler,
  patchAuthenticatorsAdminStaticIdIndexHandler,
  getAuthenticatorsAdminTotpIndexHandler,
  postAuthenticatorsAdminTotpIndexHandler,
  getAuthenticatorsAdminTotpIdIndexHandler,
  putAuthenticatorsAdminTotpIdIndexHandler,
  deleteAuthenticatorsAdminTotpIdIndexHandler,
  patchAuthenticatorsAdminTotpIdIndexHandler,
  getAuthenticatorsAdminWebauthnIndexHandler,
  postAuthenticatorsAdminWebauthnIndexHandler,
  getAuthenticatorsAdminWebauthnIdIndexHandler,
  putAuthenticatorsAdminWebauthnIdIndexHandler,
  deleteAuthenticatorsAdminWebauthnIdIndexHandler,
  patchAuthenticatorsAdminWebauthnIdIndexHandler,
  getAuthenticatorsAllIndexHandler,
  getAuthenticatorsDuoIndexHandler,
  getAuthenticatorsDuoIdIndexHandler,
  putAuthenticatorsDuoIdIndexHandler,
  deleteAuthenticatorsDuoIdIndexHandler,
  patchAuthenticatorsDuoIdIndexHandler,
  getAuthenticatorsDuoIdUsedByIndexHandler,
  getAuthenticatorsEmailIndexHandler,
  getAuthenticatorsEmailIdIndexHandler,
  putAuthenticatorsEmailIdIndexHandler,
  deleteAuthenticatorsEmailIdIndexHandler,
  patchAuthenticatorsEmailIdIndexHandler,
  getAuthenticatorsEmailIdUsedByIndexHandler,
  getAuthenticatorsEndpointIndexHandler,
  getAuthenticatorsEndpointUuidIndexHandler,
  getAuthenticatorsEndpointUuidUsedByIndexHandler,
  postAuthenticatorsPasswordIdLockIndexHandler,
  postAuthenticatorsPasswordIdUnlockIndexHandler,
  getAuthenticatorsSmsIndexHandler,
  getAuthenticatorsSmsIdIndexHandler,
  putAuthenticatorsSmsIdIndexHandler,
  deleteAuthenticatorsSmsIdIndexHandler,
  patchAuthenticatorsSmsIdIndexHandler,
  getAuthenticatorsSmsIdUsedByIndexHandler,
  getAuthenticatorsStaticIndexHandler,
  getAuthenticatorsStaticIdIndexHandler,
  putAuthenticatorsStaticIdIndexHandler,
  deleteAuthenticatorsStaticIdIndexHandler,
  patchAuthenticatorsStaticIdIndexHandler,
  getAuthenticatorsStaticIdUsedByIndexHandler,
  getAuthenticatorsTotpIndexHandler,
  getAuthenticatorsTotpIdIndexHandler,
  putAuthenticatorsTotpIdIndexHandler,
  deleteAuthenticatorsTotpIdIndexHandler,
  patchAuthenticatorsTotpIdIndexHandler,
  getAuthenticatorsTotpIdUsedByIndexHandler,
  getAuthenticatorsWebauthnIndexHandler,
  getAuthenticatorsWebauthnIdIndexHandler,
  putAuthenticatorsWebauthnIdIndexHandler,
  deleteAuthenticatorsWebauthnIdIndexHandler,
  patchAuthenticatorsWebauthnIdIndexHandler,
  getAuthenticatorsWebauthnIdUsedByIndexHandler,
} from '../routes'

export const authenticatorsHandler = new Hono()
  .get(
    '/authenticators/admin/all/',
    getAuthenticatorsAdminAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/duo/',
    getAuthenticatorsAdminDuoIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/duo/',
    postAuthenticatorsAdminDuoIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/duo/:id/',
    getAuthenticatorsAdminDuoIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/duo/:id/',
    putAuthenticatorsAdminDuoIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/duo/:id/',
    deleteAuthenticatorsAdminDuoIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/duo/:id/',
    patchAuthenticatorsAdminDuoIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/email/',
    getAuthenticatorsAdminEmailIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/email/',
    postAuthenticatorsAdminEmailIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/email/:id/',
    getAuthenticatorsAdminEmailIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/email/:id/',
    putAuthenticatorsAdminEmailIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/email/:id/',
    deleteAuthenticatorsAdminEmailIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/email/:id/',
    patchAuthenticatorsAdminEmailIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/endpoint/',
    getAuthenticatorsAdminEndpointIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/endpoint/',
    postAuthenticatorsAdminEndpointIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/endpoint/:uuid/',
    getAuthenticatorsAdminEndpointUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/endpoint/:uuid/',
    putAuthenticatorsAdminEndpointUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/endpoint/:uuid/',
    deleteAuthenticatorsAdminEndpointUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/endpoint/:uuid/',
    patchAuthenticatorsAdminEndpointUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/sms/',
    getAuthenticatorsAdminSmsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/sms/',
    postAuthenticatorsAdminSmsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/sms/:id/',
    getAuthenticatorsAdminSmsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/sms/:id/',
    putAuthenticatorsAdminSmsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/sms/:id/',
    deleteAuthenticatorsAdminSmsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/sms/:id/',
    patchAuthenticatorsAdminSmsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/static/',
    getAuthenticatorsAdminStaticIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/static/',
    postAuthenticatorsAdminStaticIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/static/:id/',
    getAuthenticatorsAdminStaticIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/static/:id/',
    putAuthenticatorsAdminStaticIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/static/:id/',
    deleteAuthenticatorsAdminStaticIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/static/:id/',
    patchAuthenticatorsAdminStaticIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/totp/',
    getAuthenticatorsAdminTotpIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/totp/',
    postAuthenticatorsAdminTotpIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/totp/:id/',
    getAuthenticatorsAdminTotpIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/totp/:id/',
    putAuthenticatorsAdminTotpIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/totp/:id/',
    deleteAuthenticatorsAdminTotpIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/totp/:id/',
    patchAuthenticatorsAdminTotpIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/webauthn/',
    getAuthenticatorsAdminWebauthnIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/admin/webauthn/',
    postAuthenticatorsAdminWebauthnIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/admin/webauthn/:id/',
    getAuthenticatorsAdminWebauthnIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/admin/webauthn/:id/',
    putAuthenticatorsAdminWebauthnIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/admin/webauthn/:id/',
    deleteAuthenticatorsAdminWebauthnIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/admin/webauthn/:id/',
    patchAuthenticatorsAdminWebauthnIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/all/',
    getAuthenticatorsAllIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/duo/',
    getAuthenticatorsDuoIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/duo/:id/',
    getAuthenticatorsDuoIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/duo/:id/',
    putAuthenticatorsDuoIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/duo/:id/',
    deleteAuthenticatorsDuoIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/duo/:id/',
    patchAuthenticatorsDuoIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/duo/:id/used_by/',
    getAuthenticatorsDuoIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/email/',
    getAuthenticatorsEmailIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/email/:id/',
    getAuthenticatorsEmailIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/email/:id/',
    putAuthenticatorsEmailIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/email/:id/',
    deleteAuthenticatorsEmailIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/email/:id/',
    patchAuthenticatorsEmailIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/email/:id/used_by/',
    getAuthenticatorsEmailIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/endpoint/',
    getAuthenticatorsEndpointIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/endpoint/:uuid/',
    getAuthenticatorsEndpointUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/endpoint/:uuid/used_by/',
    getAuthenticatorsEndpointUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/password/:id/lock/',
    postAuthenticatorsPasswordIdLockIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authenticators/password/:id/unlock/',
    postAuthenticatorsPasswordIdUnlockIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/sms/',
    getAuthenticatorsSmsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/sms/:id/',
    getAuthenticatorsSmsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/sms/:id/',
    putAuthenticatorsSmsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/sms/:id/',
    deleteAuthenticatorsSmsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/sms/:id/',
    patchAuthenticatorsSmsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/sms/:id/used_by/',
    getAuthenticatorsSmsIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/static/',
    getAuthenticatorsStaticIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/static/:id/',
    getAuthenticatorsStaticIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/static/:id/',
    putAuthenticatorsStaticIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/static/:id/',
    deleteAuthenticatorsStaticIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/static/:id/',
    patchAuthenticatorsStaticIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/static/:id/used_by/',
    getAuthenticatorsStaticIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/totp/',
    getAuthenticatorsTotpIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/totp/:id/',
    getAuthenticatorsTotpIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/totp/:id/',
    putAuthenticatorsTotpIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/totp/:id/',
    deleteAuthenticatorsTotpIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/totp/:id/',
    patchAuthenticatorsTotpIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/totp/:id/used_by/',
    getAuthenticatorsTotpIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/webauthn/',
    getAuthenticatorsWebauthnIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/webauthn/:id/',
    getAuthenticatorsWebauthnIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authenticators/webauthn/:id/',
    putAuthenticatorsWebauthnIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/authenticators/webauthn/:id/',
    deleteAuthenticatorsWebauthnIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authenticators/webauthn/:id/',
    patchAuthenticatorsWebauthnIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/authenticators/webauthn/:id/used_by/',
    getAuthenticatorsWebauthnIdUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
