import { Hono } from 'hono'
import {
  getAdminCourierMessagesHandler,
  getAdminCourierMessagesIdHandler,
  getAdminIdentitiesHandler,
  postAdminIdentitiesHandler,
  patchAdminIdentitiesHandler,
  getAdminIdentitiesByExternalExternalIDHandler,
  getAdminIdentitiesIdHandler,
  putAdminIdentitiesIdHandler,
  deleteAdminIdentitiesIdHandler,
  patchAdminIdentitiesIdHandler,
  deleteAdminIdentitiesIdCredentialsTypeHandler,
  getAdminIdentitiesIdSessionsHandler,
  deleteAdminIdentitiesIdSessionsHandler,
  postAdminRecoveryCodeHandler,
  postAdminRecoveryLinkHandler,
  getAdminSessionsHandler,
  postAdminSessionsHandler,
  getAdminSessionsIdHandler,
  deleteAdminSessionsIdHandler,
  patchAdminSessionsIdExtendHandler,
  postAdminTestLoginFlowsHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/courier/messages',
    getAdminCourierMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/courier/messages/:id',
    getAdminCourierMessagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/identities',
    getAdminIdentitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/identities',
    postAdminIdentitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/identities',
    patchAdminIdentitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/identities/by/external/:externalID',
    getAdminIdentitiesByExternalExternalIDHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/identities/:id',
    getAdminIdentitiesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/identities/:id',
    putAdminIdentitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/identities/:id',
    deleteAdminIdentitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/identities/:id',
    patchAdminIdentitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/identities/:id/credentials/:type',
    deleteAdminIdentitiesIdCredentialsTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/identities/:id/sessions',
    getAdminIdentitiesIdSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/identities/:id/sessions',
    deleteAdminIdentitiesIdSessionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/recovery/code',
    postAdminRecoveryCodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/recovery/link',
    postAdminRecoveryLinkHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sessions',
    getAdminSessionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/sessions',
    postAdminSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/sessions/:id',
    getAdminSessionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/sessions/:id',
    deleteAdminSessionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/sessions/:id/extend',
    patchAdminSessionsIdExtendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/test-login-flows',
    postAdminTestLoginFlowsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
