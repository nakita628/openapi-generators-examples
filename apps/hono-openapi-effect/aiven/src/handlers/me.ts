import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CheckPasswordStrengthExistingUserRequestBodySchema,
  CheckPasswordStrengthExistingUserResponseSchema,
  TwoFactorAuthConfigureRequestBodySchema,
  TwoFactorAuthConfigureResponseSchema,
  TwoFactorAuthConfigureOTPRequestBodySchema,
  TwoFactorAuthConfigureOTPResponseSchema,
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
} from '../components'

export const meHandler = new Hono()
  .post(
    '/me/password_strength',
    describeRoute({
      summary: 'Check password strength for an existing user',
      tags: ['Users'],
      operationId: 'CheckPasswordStrengthExistingUser',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(CheckPasswordStrengthExistingUserResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: [] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(CheckPasswordStrengthExistingUserRequestBodySchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/2fa',
    describeRoute({
      summary: 'Configure two-factor authentication',
      tags: ['Users'],
      operationId: 'TwoFactorAuthConfigure',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorAuthConfigureResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TwoFactorAuthConfigureRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/2fa/otp',
    describeRoute({
      summary: 'Complete one-time password configuration',
      tags: ['Users'],
      operationId: 'TwoFactorAuthConfigureOTP',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TwoFactorAuthConfigureOTPResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(TwoFactorAuthConfigureOTPRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me/account/invites/accept',
    describeRoute({
      summary: 'Accept all invites for a single account',
      tags: ['Users'],
      operationId: 'UserAccountInvitesAccept',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/me/account/invites/accept is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation/{user_email} instead. It will be removed on 2026-05-19.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountInvitesAcceptResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/account/invites',
    describeRoute({
      summary: 'List pending account invites',
      tags: ['Users'],
      operationId: 'UserAccountInvitesList',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/me/account/invites is deprecated. Use https://api.aiven.io/v1/organization/{organization_id}/invitation instead. It will be removed on 2026-05-19.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountInvitesListResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me/account/invites/reject',
    describeRoute({
      summary: 'Reject invite to a team',
      tags: ['Users'],
      operationId: 'UserAccountInvitesReject',
      deprecated: true,
      description:
        '<p>The API endpoint /v1/me/account/invites/reject is deprecated and will be removed on 2026-04-21.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserAccountInvitesRejectResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/me/authentication_methods/:user_authentication_method_id',
    describeRoute({
      summary: 'Delete linked authentication method, and revoke all associated access tokens',
      tags: ['Users'],
      operationId: 'UserAuthenticationMethodDelete',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UserAuthenticationMethodDeleteResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_authentication_method_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/authentication_methods',
    describeRoute({
      summary: 'List linked authentication methods',
      tags: ['Users'],
      operationId: 'UserAuthenticationMethodsList',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(UserAuthenticationMethodsListResponseSchema),
              ),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:read', 'authentication:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me/expire_tokens',
    describeRoute({
      summary: 'Expire all authorization tokens',
      tags: ['Users'],
      operationId: 'UserExpireTokens',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserExpireTokensResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me',
    describeRoute({
      summary: "Get information for the current session's user",
      tags: ['Users'],
      operationId: 'UserInfo',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserInfoResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:read'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/me',
    describeRoute({
      summary: 'Edit profile',
      tags: ['Users'],
      operationId: 'UserUpdate',
      description:
        "<p>Updates details for the user. Returns user's updated information upon success.</p>",
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserUpdateResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UserUpdateRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me/logout',
    describeRoute({
      summary: 'Logout user, removing current authentication token',
      tags: ['Users'],
      operationId: 'UserLogout',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserLogoutResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    describeRoute({
      summary: 'Change user password',
      tags: ['Users'],
      operationId: 'UserPasswordChange',
      description:
        '<p>Sets a new password for the user. Immediately expires all existing authentication tokens.</p>',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserPasswordChangeResponseSchema)),
            },
          },
        },
      },
      security: [{ tokenAuth: [], oauth2: ['user:write', 'authentication:write'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(UserPasswordChangeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/me/referral/validation/:referral_code',
    describeRoute({
      summary: 'Validate referral_code code',
      tags: ['Users'],
      operationId: 'ValidateReferralCode',
      responses: {
        '200': {
          description: 'Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ValidateReferralCodeResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ referral_code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
