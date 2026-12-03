import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LoginResponseDtoSchema,
  OAuthAuthorizeResponseDtoSchema,
  OAuthBackchannelLogoutDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
  UserAdminResponseDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const oauthHandler = new Hono()
  .post(
    '/oauth/authorize',
    describeRoute({
      description: 'Initiate the OAuth authorization process.',
      operationId: 'startOAuth',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OAuthAuthorizeResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Start OAuth',
      tags: ['Authentication'],
    }),
    validator('json', toStandardSchemaV1(OAuthConfigDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/backchannel-logout',
    describeRoute({
      description:
        'Logout the OAuth account and invalidate the session specified by the sid claim or all sessions if the sid claim is not present.',
      operationId: 'logoutOAuth',
      responses: { '200': { description: '' } },
      summary: 'Backchannel OAuth logout',
      tags: ['Authentication'],
    }),
    validator('form', toStandardSchemaV1(OAuthBackchannelLogoutDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/callback',
    describeRoute({
      description:
        'Complete the OAuth authorization process by exchanging the authorization code for a session token.',
      operationId: 'finishOAuth',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LoginResponseDtoSchema)) },
          },
          description: '',
        },
      },
      summary: 'Finish OAuth',
      tags: ['Authentication'],
    }),
    validator('json', toStandardSchemaV1(OAuthCallbackDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/link',
    describeRoute({
      description: 'Link an OAuth account to the authenticated user.',
      operationId: 'linkOAuthAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Link OAuth account',
      tags: ['Authentication'],
    }),
    validator('json', toStandardSchemaV1(OAuthCallbackDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth/mobile-redirect',
    describeRoute({
      description:
        'Requests to this URL are automatically forwarded to the mobile app, and is used in some cases for OAuth redirecting.',
      operationId: 'redirectOAuthToMobile',
      responses: { '200': { description: '' } },
      summary: 'Redirect OAuth to mobile',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth/unlink',
    describeRoute({
      description: 'Unlink the OAuth account from the authenticated user.',
      operationId: 'unlinkOAuthAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UserAdminResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Unlink OAuth account',
      tags: ['Authentication'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
