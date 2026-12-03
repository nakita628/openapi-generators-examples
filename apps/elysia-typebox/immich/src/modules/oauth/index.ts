import { Elysia, t } from 'elysia'
import {
  LoginResponseDtoSchema,
  OAuthAuthorizeResponseDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
  UserAdminResponseDtoSchema,
  UserAvatarColorSchema,
  UserLicenseSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { OauthModel } from './model'

export const oauth = new Elysia()
  .model({
    LoginResponseDto: LoginResponseDtoSchema,
    OAuthAuthorizeResponseDto: OAuthAuthorizeResponseDtoSchema,
    OAuthCallbackDto: OAuthCallbackDtoSchema,
    OAuthConfigDto: OAuthConfigDtoSchema,
    UserAdminResponseDto: UserAdminResponseDtoSchema,
    UserAvatarColor: UserAvatarColorSchema,
    UserLicense: UserLicenseSchema,
    UserStatus: UserStatusSchema,
  })
  .post('/oauth/authorize', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthConfigDto',
    response: { 201: 'OAuthAuthorizeResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Start OAuth',
      description: 'Initiate the OAuth authorization process.',
      operationId: 'startOAuth',
    },
  })
  .post('/oauth/backchannel-logout', ({ body }) => { throw new Error('Not implemented') }, {
    body: OauthModel.logoutOAuthBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Backchannel OAuth logout',
      description:
        'Logout the OAuth account and invalidate the session specified by the sid claim or all sessions if the sid claim is not present.',
      operationId: 'logoutOAuth',
    },
  })
  .post('/oauth/callback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthCallbackDto',
    response: { 201: 'LoginResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Finish OAuth',
      description:
        'Complete the OAuth authorization process by exchanging the authorization code for a session token.',
      operationId: 'finishOAuth',
    },
  })
  .post('/oauth/link', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'OAuthCallbackDto',
    response: { 200: 'UserAdminResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Link OAuth account',
      description: 'Link an OAuth account to the authenticated user.',
      operationId: 'linkOAuthAccount',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/oauth/mobile-redirect', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Redirect OAuth to mobile',
      description:
        'Requests to this URL are automatically forwarded to the mobile app, and is used in some cases for OAuth redirecting.',
      operationId: 'redirectOAuthToMobile',
    },
  })
  .post('/oauth/unlink', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserAdminResponseDto' },
    detail: {
      tags: ['Authentication'],
      summary: 'Unlink OAuth account',
      description: 'Unlink the OAuth account from the authenticated user.',
      operationId: 'unlinkOAuthAccount',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
