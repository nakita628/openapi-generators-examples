import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DeviceAuthorizationSchema,
  ErrorOAuth2Schema,
  GenericErrorSchema,
  OAuth2ClientSchema,
  OAuth2TokenExchangeSchema,
  EmptyResponseResponse,
  ErrorOAuth2BadRequestResponse,
  ErrorOAuth2DefaultResponse,
  ErrorOAuth2NotFoundResponse,
} from '../components'

export const oauth2Handler = new Hono()
  .get(
    '/oauth2/auth',
    describeRoute({
      description:
        'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries at https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
      operationId: 'oAuth2Authorize',
      responses: {
        '302': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'OAuth 2.0 Authorize Endpoint',
      tags: ['oAuth2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device/auth',
    describeRoute({
      description:
        'This endpoint is not documented here because you should never use your own implementation to perform OAuth2 flows.\nOAuth2 is a very popular protocol and a library for your programming language will exist.\n\nTo learn more about this flow please refer to the specification: https://tools.ietf.org/html/rfc8628',
      operationId: 'oAuth2DeviceFlow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceAuthorizationSchema)),
            },
          },
          description: 'deviceAuthorization',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'The OAuth 2.0 Device Authorize Endpoint',
      tags: ['oAuth2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/device/verify',
    describeRoute({
      description:
        'This is the device user verification endpoint. The user is redirected here when trying to log in using the device flow.',
      operationId: 'performOAuth2DeviceVerificationFlow',
      responses: {
        '302': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      summary: 'OAuth 2.0 Device Verification Endpoint',
      tags: ['oAuth2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/register',
    describeRoute({
      description:
        'This endpoint behaves like the administrative counterpart (`createOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol. This feature needs to be enabled in the configuration. This endpoint\nis disabled by default. It can be enabled by an administrator.\n\nPlease note that using this endpoint you are not able to choose the `client_secret` nor the `client_id` as those\nvalues will be server generated when specifying `token_endpoint_auth_method` as `client_secret_basic` or\n`client_secret_post`.\n\nThe `client_secret` will be returned in the response and you will not be able to retrieve it later on.\nWrite the secret down and keep it somewhere safe.',
      operationId: 'createOidcDynamicClient',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '400': ErrorOAuth2BadRequestResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      summary: 'Register OAuth2 Client using OpenID Dynamic Client Registration',
      tags: ['oidc'],
    }),
    validator('json', Schema.toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/register/:id',
    describeRoute({
      description:
        "This endpoint behaves like the administrative counterpart (`getOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.",
      operationId: 'getOidcDynamicClient',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        default: ErrorOAuth2DefaultResponse,
      },
      security: [{ bearer: [] }],
      summary: 'Get OAuth2 Client using OpenID Dynamic Client Registration',
      tags: ['oidc'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/oauth2/register/:id',
    describeRoute({
      description:
        "This endpoint behaves like the administrative counterpart (`setOAuth2Client`) but is capable of facing the\npublic internet directly to be used by third parties. It implements the OpenID Connect\nDynamic Client Registration Protocol.\n\nThis feature is disabled per default. It can be enabled by a system administrator.\n\nIf you pass `client_secret` the secret is used, otherwise the existing secret is used. If set, the secret is echoed in the response.\nIt is not possible to retrieve it later on.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.",
      operationId: 'setOidcDynamicClient',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuth2ClientSchema)) },
          },
          description: 'oAuth2Client',
        },
        '404': ErrorOAuth2NotFoundResponse,
        default: ErrorOAuth2DefaultResponse,
      },
      security: [{ bearer: [] }],
      summary: 'Set OAuth2 Client using OpenID Dynamic Client Registration',
      tags: ['oidc'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(OAuth2ClientSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth2/register/:id',
    describeRoute({
      description:
        "This endpoint behaves like the administrative counterpart (`deleteOAuth2Client`) but is capable of facing the\npublic internet directly and can be used in self-service. It implements the OpenID Connect\nDynamic Client Registration Protocol. This feature needs to be enabled in the configuration. This endpoint\nis disabled by default. It can be enabled by an administrator.\n\nTo use this endpoint, you will need to present the client's authentication credentials. If the OAuth2 Client\nuses the Token Endpoint Authentication Method `client_secret_post`, you need to present the client secret in the URL query.\nIf it uses `client_secret_basic`, present the Client ID and the Client Secret in the Authorization header.\n\nOAuth 2.0 clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are\ngenerated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.",
      operationId: 'deleteOidcDynamicClient',
      responses: {
        '204': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GenericErrorSchema)) },
          },
          description: 'genericError',
        },
      },
      security: [{ bearer: [] }],
      summary:
        'Delete OAuth 2.0 Client using the OpenID Dynamic Client Registration Management Protocol',
      tags: ['oidc'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/revoke',
    describeRoute({
      description:
        'Revoking a token (both access and refresh) means that the tokens will be invalid. A revoked access token can no\nlonger be used to make access requests, and a revoked refresh token can no longer be used to refresh an access token.\nRevoking a refresh token also invalidates the access token that was created with it. A token may only be revoked by\nthe client the token was generated for.',
      operationId: 'revokeOAuth2Token',
      responses: {
        '200': EmptyResponseResponse,
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      security: [{ basic: [] }, { oauth2: [] }],
      summary: 'Revoke OAuth 2.0 Access or Refresh Token',
      tags: ['oAuth2'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/sessions/logout',
    describeRoute({
      description:
        'This endpoint initiates and completes user logout at the Ory OAuth2 & OpenID provider and initiates OpenID Connect Front- / Back-channel logout:\n\nhttps://openid.net/specs/openid-connect-frontchannel-1_0.html\nhttps://openid.net/specs/openid-connect-backchannel-1_0.html\n\nBack-channel logout is performed asynchronously and does not affect logout flow.',
      operationId: 'revokeOidcSession',
      responses: { '302': EmptyResponseResponse },
      summary: 'OpenID Connect Front- and Back-channel Enabled Logout',
      tags: ['oidc'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    describeRoute({
      description:
        'Use open source libraries to perform OAuth 2.0 and OpenID Connect\navailable for any programming language. You can find a list of libraries here https://oauth.net/code/\n\nThis endpoint should not be used via the Ory SDK and is only included for technical reasons.\nInstead, use one of the libraries linked above.',
      operationId: 'oauth2TokenExchange',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OAuth2TokenExchangeSchema)),
            },
          },
          description: 'oAuth2TokenExchange',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorOAuth2Schema)) },
          },
          description: 'errorOAuth2',
        },
      },
      security: [{ basic: [] }, { oauth2: [] }],
      summary: 'The OAuth 2.0 Token Endpoint',
      tags: ['oAuth2'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(Schema.String),
          grant_type: Schema.String,
          redirect_uri: Schema.optionalKey(Schema.String),
          refresh_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
