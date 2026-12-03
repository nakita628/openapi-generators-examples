import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessTokenSchema,
  DeviceApprovalResponseSchema,
  DeviceResponseSchema,
  ErrorsSchema,
  IntrospectResponseSchema,
  OAuthErrorSchema,
  UserinfoResponseSchema,
} from '../components'

export const oauth2Handler = new Hono()
  .post(
    '/oauth2/device/approve',
    describeRoute({
      description: 'Approve a device grant. OR Approve a device grant.',
      operationId: 'createDeviceApprove',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceApprovalResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorsSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client secret. This value will be required if client authentication is enabled.',
            }),
          ),
          user_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'The end-user verification code.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device/user-code',
    describeRoute({
      description:
        'Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant. OR Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant.  This request will require an API key.',
      operationId: 'createDeviceUserCode',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/device/validate',
    describeRoute({
      description:
        'Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant. OR Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant.',
      operationId: 'retrieveDeviceValidate',
      responses: { '200': { description: 'Success' }, default: { description: 'Error' } },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_code: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/device_authorize',
    describeRoute({
      description:
        'Start the Device Authorization flow using a request body OR Start the Device Authorization flow using form-encoded parameters',
      operationId: 'createDevice_authorize',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DeviceResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A space-delimited string of the requested scopes. Defaults to all scopes configured in the Application's OAuth configuration.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/introspect',
    describeRoute({
      description:
        'Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant.',
      operationId: 'createIntrospect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IntrospectResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The access token returned by this OAuth provider as the result of a successful client credentials grant.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/oauth2/token',
    describeRoute({
      description:
        'Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Make a Client Credentials grant request to obtain an access token. OR Make a Client Credentials grant request to obtain an access token.',
      operationId: 'createToken',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessTokenSchema)) },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The login identifier of the user. The login identifier can be either the email or the username.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'The user’s password.' }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique client identifier. The client Id is the Id of the FusionAuth Application in which you are attempting to authenticate. This parameter is optional when the Authorization header is provided. This parameter is optional when Basic Authorization is used to authenticate this request.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client secret. This value may optionally be provided in the request body instead of the Authorization header.',
            }),
          ),
          grant_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The grant type to be used. This value must be set to password',
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This parameter is optional and if omitted, the same scope requested during the authorization request will be used. If provided the scopes must match those requested during the initial authorization request.',
            }),
          ),
          user_code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The end-user verification code. This code is required if using this endpoint to approve the Device Authorization.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth2/userinfo',
    describeRoute({
      description:
        'Call the UserInfo endpoint to retrieve User Claims from the access token issued by FusionAuth.',
      operationId: 'retrieveUserInfoFromAccessTokenWithId',
      security: [{ BearerAuth: [] }],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserinfoResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OAuthErrorSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
