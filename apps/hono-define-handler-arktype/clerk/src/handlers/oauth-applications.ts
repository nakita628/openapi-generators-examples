import { Hono } from 'hono'
import {
  getOauthApplicationsHandler,
  postOauthApplicationsHandler,
  getOauthApplicationsOauthApplicationIdHandler,
  deleteOauthApplicationsOauthApplicationIdHandler,
  patchOauthApplicationsOauthApplicationIdHandler,
  putOauthApplicationsOauthApplicationIdLogoHandler,
  postOauthApplicationsOauthApplicationIdRotateSecretHandler,
  postOauthApplicationsOauthApplicationIdRevokeTokenHandler,
  postOauthApplicationsAccessTokensVerifyHandler,
} from '../routes'

export const oauthApplicationsHandler = new Hono()
  .get(
    '/oauth_applications',
    getOauthApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth_applications',
    postOauthApplicationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth_applications/:oauth_application_id',
    getOauthApplicationsOauthApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/oauth_applications/:oauth_application_id',
    deleteOauthApplicationsOauthApplicationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/oauth_applications/:oauth_application_id',
    patchOauthApplicationsOauthApplicationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/oauth_applications/:oauth_application_id/logo',
    putOauthApplicationsOauthApplicationIdLogoHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth_applications/:oauth_application_id/rotate_secret',
    postOauthApplicationsOauthApplicationIdRotateSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth_applications/:oauth_application_id/revoke_token',
    postOauthApplicationsOauthApplicationIdRevokeTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth_applications/access_tokens/verify',
    postOauthApplicationsAccessTokensVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
