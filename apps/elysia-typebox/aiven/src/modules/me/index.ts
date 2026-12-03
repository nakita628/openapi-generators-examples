import { Elysia } from 'elysia'
import {
  CheckPasswordStrengthExistingUserRequestBodySchema,
  CheckPasswordStrengthExistingUserResponseSchema,
  TwoFactorAuthConfigureOTPRequestBodySchema,
  TwoFactorAuthConfigureOTPResponseSchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureResponseSchema,
  UserAccountInvitesAcceptResponseSchema,
  UserAccountInvitesListResponseSchema,
  UserAccountInvitesRejectResponseSchema,
  UserAuthenticationMethodDeleteResponseSchema,
  UserAuthenticationMethodsListResponseSchema,
  UserExpireTokensResponseSchema,
  UserInfoResponseSchema,
  UserLogoutResponseSchema,
  UserPasswordChangeRequestBodySchema,
  UserPasswordChangeResponseSchema,
  UserUpdateRequestBodySchema,
  UserUpdateResponseSchema,
  ValidateReferralCodeResponseSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    CheckPasswordStrengthExistingUserRequestBody:
      CheckPasswordStrengthExistingUserRequestBodySchema,
    CheckPasswordStrengthExistingUserResponse: CheckPasswordStrengthExistingUserResponseSchema,
    TwoFactorAuthConfigureOTPRequestBody: TwoFactorAuthConfigureOTPRequestBodySchema,
    TwoFactorAuthConfigureOTPResponse: TwoFactorAuthConfigureOTPResponseSchema,
    TwoFactorAuthConfigureRequestBody: TwoFactorAuthConfigureRequestBodySchema,
    TwoFactorAuthConfigureResponse: TwoFactorAuthConfigureResponseSchema,
    UserAccountInvitesAcceptResponse: UserAccountInvitesAcceptResponseSchema,
    UserAccountInvitesListResponse: UserAccountInvitesListResponseSchema,
    UserAccountInvitesRejectResponse: UserAccountInvitesRejectResponseSchema,
    UserAuthenticationMethodDeleteResponse: UserAuthenticationMethodDeleteResponseSchema,
    UserAuthenticationMethodsListResponse: UserAuthenticationMethodsListResponseSchema,
    UserExpireTokensResponse: UserExpireTokensResponseSchema,
    UserInfoResponse: UserInfoResponseSchema,
    UserLogoutResponse: UserLogoutResponseSchema,
    UserPasswordChangeRequestBody: UserPasswordChangeRequestBodySchema,
    UserPasswordChangeResponse: UserPasswordChangeResponseSchema,
    UserUpdateRequestBody: UserUpdateRequestBodySchema,
    UserUpdateResponse: UserUpdateResponseSchema,
    ValidateReferralCodeResponse: ValidateReferralCodeResponseSchema,
  })
  .post('/me/password_strength', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckPasswordStrengthExistingUserRequestBody',
    response: { 200: 'CheckPasswordStrengthExistingUserResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Check password strength for an existing user',
      operationId: 'CheckPasswordStrengthExistingUser',
      security: [{ tokenAuth: [], oauth2: [] }],
    },
  })
  .put('/me/2fa', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TwoFactorAuthConfigureRequestBody',
    response: { 200: 'TwoFactorAuthConfigureResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Configure two-factor authentication',
      operationId: 'TwoFactorAuthConfigure',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .put('/me/2fa/otp', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TwoFactorAuthConfigureOTPRequestBody',
    response: { 200: 'TwoFactorAuthConfigureOTPResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Complete one-time password configuration',
      operationId: 'TwoFactorAuthConfigureOTP',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .post('/me/account/invites/accept', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAccountInvitesAcceptResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Accept all invites for a single account',
      description:
        '<p>The API endpoint /v1/me/account/invites/accept is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-19.</p>',
      operationId: 'UserAccountInvitesAccept',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .get('/me/account/invites', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAccountInvitesListResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List pending account invites',
      description:
        '<p>The API endpoint /v1/me/account/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-19.</p>',
      operationId: 'UserAccountInvitesList',
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    },
  })
  .post('/me/account/invites/reject', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAccountInvitesRejectResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Reject invite to a team',
      description:
        '<p>The API endpoint /v1/me/account/invites/reject is deprecated and will be removed on 2026-04-21.</p>',
      operationId: 'UserAccountInvitesReject',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .delete('/me/authentication_methods/:user_authentication_method_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.UserAuthenticationMethodDeleteParams,
    response: { 200: 'UserAuthenticationMethodDeleteResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Delete linked authentication method, and revoke all associated access tokens',
      operationId: 'UserAuthenticationMethodDelete',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .get('/me/authentication_methods', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAuthenticationMethodsListResponse' },
    detail: {
      tags: ['Users'],
      summary: 'List linked authentication methods',
      operationId: 'UserAuthenticationMethodsList',
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    },
  })
  .post('/me/expire_tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserExpireTokensResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Expire all authorization tokens',
      operationId: 'UserExpireTokens',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserInfoResponse' },
    detail: {
      tags: ['Users'],
      summary: "Get information for the current session's user",
      operationId: 'UserInfo',
      security: [{ tokenAuth: [], oauth2: ['user:read'] }],
    },
  })
  .patch('/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserUpdateRequestBody',
    response: { 200: 'UserUpdateResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Edit profile',
      description:
        "<p>Updates details for the user. Returns user's updated information upon success.</p>",
      operationId: 'UserUpdate',
      security: [{ tokenAuth: [], oauth2: ['user:write'] }],
    },
  })
  .post('/me/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserLogoutResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Logout user, removing current authentication token',
      operationId: 'UserLogout',
      security: [{ tokenAuth: [], oauth2: [] }],
    },
  })
  .put('/me/password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserPasswordChangeRequestBody',
    response: { 200: 'UserPasswordChangeResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Change user password',
      description:
        '<p>Sets a new password for the user. Immediately expires all existing authentication tokens.</p>',
      operationId: 'UserPasswordChange',
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    },
  })
  .get('/me/referral/validation/:referral_code', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.ValidateReferralCodeParams,
    response: { 200: 'ValidateReferralCodeResponse' },
    detail: {
      tags: ['Users'],
      summary: 'Validate referral_code code',
      operationId: 'ValidateReferralCode',
    },
  })
