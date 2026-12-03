import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  AccountTokenByCodeRequestSchema,
  AccountTokenRequestSchema,
  DeviceAuthorizationCodeSchema,
  DeviceRegistrationRequestSchema,
  ProfileTokenRequestSchema,
  ServiceErrorSchema,
  SingleSignOnRequestSchema,
  TokenRefreshRequestSchema,
} from '../components'

export const authorizationHandler = new Hono()
  .post(
    '/authorization',
    describeRoute({
      description:
        'Request one or more `Account` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restricted endpoints\nwill require a specific token type (e.g Account) with a specific scope (e.g. Catalog)\nbefore access is granted.\n\nFor convenience, where a Profile level token with the same scope exists it will also be returned.\n\nAuthorization with pin is not supported on this endpoint anymore. Use `/itv/pinauthorization`\nendpoint instead.\n',
      operationId: 'getAccountToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccessTokenSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', AccountTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorization',
    describeRoute({
      description:
        'When a user signs out of an application we need to clear some\nbasic cookies we assigned them during token authorization.\n',
      operationId: 'signOut',
      responses: {
        '204': { description: 'OK' },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device',
    describeRoute({
      description:
        'Get Catalog tokens for an account using a device authorization code.\nWhere a Profile level token of Catalog scope exists it will also be returned.\n\nThis is the final step in the process of authorizing a device by pin code.\n\nFirstly the device must request a generated authorization code via the\n`/authorization/device/code` endpoint.\n\nThe code is subsequently used to authorize the device to sign in to a given\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, this endpoint will allow the device to sign in without\nneeding to provide the credentials of the user.\n',
      operationId: 'getAccountTokenByCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccessTokenSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', AccountTokenByCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/device/code',
    describeRoute({
      description:
        'Get a generated device authorization code.\n\nThis is the first step in the process of authorizing a device by pin code.\nThe device will make a request to this endpoint providing a unique identifier\nfor the device such as a serial number. This endpoint will then return a\ngenerated code which is tied to the given device.\n\nThe code may subsequently be used to authorize the device to sign in to an\naccount via the `/account/devices/authorization` endpoint. Typically this\nwill be from a page presented in the web app under the account section.\n\nOnce authorized, the device will then be able to sign in to that account\nvia the `/authorization/device` endpoint, without needing to provide the \ncredentials of the user.\n',
      operationId: 'generateDeviceAuthorizationCode',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceAuthorizationCodeSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', DeviceRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/profile',
    describeRoute({
      description:
        'Request one or more `Profile` level authorization tokens each with a chosen scope.\n\nTokens are used to access restricted service endpoints. These restriced endpoints\nwill require a specific token type (e.g Profile) with a specific scope (e.g. Catalog)\nbefore access is granted.\n',
      operationId: 'getProfileToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccessTokenSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      security: [{ accountAuth: ['Catalog'] }],
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', ProfileTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/refresh',
    describeRoute({
      description:
        'Refresh an account or profile level authorization token which is marked as refreshable.',
      operationId: 'refreshToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccessTokenSchema) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Invalid access token.',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '415': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Unsupported Media Type',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Service error.',
        },
      },
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', TokenRefreshRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorization/sso',
    describeRoute({
      description: 'Exchange a third party single-sign-on token for our own authorization tokens.',
      operationId: 'singleSignOn',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(AccessTokenSchema)) } },
          description: 'OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Bad request.',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description:
            "Unauthorized.\n\nError codes:\n  - 6000: Unknown or default error code.\n  - 6001: An account with the same email already exists but it's not linked to this social identity.\n  - 6002: The social provider token provided is invalid.\n  - 6003: The account is already linked to a different account with the same provider.\n  - 6004: The user data returned from the social provider is missing the email address.\n",
        },
        '403': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Forbidden.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Not found.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
          description: 'Internal server error.',
        },
      },
      tags: ['authorization'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ff: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: v.string(),
        }),
      ),
    ),
    validator('json', SingleSignOnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
