import { Hono } from 'hono'
import {
  postV2AccountsMfaEnrollmentFinalizeHandler,
  postV2AccountsMfaEnrollmentStartHandler,
  postV2AccountsMfaEnrollmentWithdrawHandler,
  postV2AccountsMfaSignInFinalizeHandler,
  postV2AccountsMfaSignInStartHandler,
  postV2AccountsPasskeyEnrollmentFinalizeHandler,
  postV2AccountsPasskeyEnrollmentStartHandler,
  postV2AccountsPasskeySignInFinalizeHandler,
  postV2AccountsPasskeySignInStartHandler,
  postV2AccountsRevokeTokenHandler,
  getV2DefaultSupportedIdpsHandler,
  getV2RecaptchaConfigHandler,
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2ParentDefaultSupportedIdpConfigsHandler,
  postV2ParentDefaultSupportedIdpConfigsHandler,
  getV2ParentInboundSamlConfigsHandler,
  postV2ParentInboundSamlConfigsHandler,
  getV2ParentOauthIdpConfigsHandler,
  postV2ParentOauthIdpConfigsHandler,
  getV2ParentTenantsHandler,
  postV2ParentTenantsHandler,
  postV2ProjectIdentityPlatformInitializeAuthHandler,
  postV2ResourceGetIamPolicyHandler,
  postV2ResourceSetIamPolicyHandler,
  postV2ResourceTestIamPermissionsHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/accounts/mfaEnrollment:finalize',
    postV2AccountsMfaEnrollmentFinalizeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/mfaEnrollment:start',
    postV2AccountsMfaEnrollmentStartHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/mfaEnrollment:withdraw',
    postV2AccountsMfaEnrollmentWithdrawHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/mfaSignIn:finalize',
    postV2AccountsMfaSignInFinalizeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/mfaSignIn:start',
    postV2AccountsMfaSignInStartHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/passkeyEnrollment:finalize',
    postV2AccountsPasskeyEnrollmentFinalizeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/passkeyEnrollment:start',
    postV2AccountsPasskeyEnrollmentStartHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/passkeySignIn:finalize',
    postV2AccountsPasskeySignInFinalizeHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts/passkeySignIn:start',
    postV2AccountsPasskeySignInStartHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/accounts:revokeToken',
    postV2AccountsRevokeTokenHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/defaultSupportedIdps',
    getV2DefaultSupportedIdpsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/recaptchaConfig',
    getV2RecaptchaConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/defaultSupportedIdpConfigs',
    getV2ParentDefaultSupportedIdpConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/defaultSupportedIdpConfigs',
    postV2ParentDefaultSupportedIdpConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/inboundSamlConfigs',
    getV2ParentInboundSamlConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/inboundSamlConfigs',
    postV2ParentInboundSamlConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/oauthIdpConfigs',
    getV2ParentOauthIdpConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/oauthIdpConfigs',
    postV2ParentOauthIdpConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/tenants',
    getV2ParentTenantsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/tenants',
    postV2ParentTenantsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:project/identityPlatform:initializeAuth',
    postV2ProjectIdentityPlatformInitializeAuthHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:getIamPolicy',
    postV2ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:setIamPolicy',
    postV2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:resource:testIamPermissions',
    postV2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
