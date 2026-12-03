import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  _403Schema,
  _449Schema,
  InlineResponse201Schema,
  InlineResponse2011Schema,
  InlineResponse202Schema,
} from '../components'

export const authenticationHandler = new Hono()
  .put(
    '/authentication/appkey',
    describeRoute({
      description: 'Pass your app key to deactivate the key',
      operationId: 'auth_appkey_put',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InlineResponse202Schema) } },
          description: 'App key deactivated',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Deactivate app key',
      tags: ['authentication'],
    }),
    validator('query', v.object({ app_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/appkey',
    describeRoute({
      description: 'Request a new app key by passing username and password for app account',
      operationId: 'auth_appkey_post',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InlineResponse201Schema) } },
          description: 'app key created',
        },
      },
      security: [],
      summary: 'Request app key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      v.object({
        username: v.string(),
        password: v.string(),
        supportsYubikey: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/appkey',
    describeRoute({
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      operationId: 'auth_appkey_patch',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InlineResponse202Schema) } },
          description: 'App key deactivated',
        },
      },
      security: [],
      summary: 'Compromise app key',
      tags: ['authentication'],
    }),
    validator('query', v.object({ app_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/authkey',
    describeRoute({
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'auth_authkey_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InlineResponse2011Schema) } },
          description: 'User Authenticated Sucessfully',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
        '403': {
          content: { 'application/json': { schema: resolver(_403Schema) } },
          description: 'Access Denied',
        },
        '449': {
          content: { 'application/json': { schema: resolver(_449Schema) } },
          description: 'OTP required but not supplied. Please resubmit request with OTP',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Request auth key for user (login user)',
      tags: ['authentication'],
    }),
    validator(
      'query',
      v.object({
        username: v.string(),
        password: v.string(),
        otp: v.optional(v.string()),
        deviceName: v.optional(v.string()),
        identifierForVendor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authentication/authkey',
    describeRoute({
      description: 'Deactivate auth key for user logging them out of your application',
      operationId: 'auth_authkey_put',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InlineResponse202Schema) } },
          description: 'Success',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
      },
      security: [{ app_key: [] }],
      summary: 'Deactivate auth key (logout)',
      tags: ['authentication'],
    }),
    validator('query', v.object({ auth_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/authkey',
    describeRoute({
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'auth_authkey_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(InlineResponse2011Schema) } },
          description: 'User Authenticated Sucessfully',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
        '403': {
          content: { 'application/json': { schema: resolver(_403Schema) } },
          description: 'Access Denied',
        },
        '449': {
          content: { 'application/json': { schema: resolver(_449Schema) } },
          description: 'OTP required but not supplied. Please resubmit request with OTP',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Request auth key for user (login user)',
      tags: ['authentication'],
    }),
    validator(
      'query',
      v.object({ username: v.string(), password: v.string(), otp: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authentication/authkey',
    describeRoute({
      description: 'Mark user auth key as compromised',
      operationId: 'auth_authkey_patch',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(InlineResponse202Schema) } },
          description: 'Auth key marked as compromised and locked',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
      },
      security: [],
      summary: 'Compromise auth key',
      tags: ['authentication'],
    }),
    validator('query', v.object({ auth_key: v.string(), comments: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authentication/verifyotp',
    describeRoute({
      description: 'Verifies YubiKey OTP for authenticated user',
      operationId: 'auth_verifyotp_get',
      responses: {
        '200': { description: 'User Authenticated Sucessfully' },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey/AuthKey' },
        '403': {
          content: { 'application/json': { schema: resolver(_403Schema) } },
          description: 'Access Denied',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'Verifies YubiKey OTP for authenticated user',
      tags: ['authentication'],
    }),
    validator('query', v.object({ otp: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
