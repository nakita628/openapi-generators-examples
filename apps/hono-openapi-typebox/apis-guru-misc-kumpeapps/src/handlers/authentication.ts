import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _403Schema,
  _449Schema,
  InlineResponse201Schema,
  InlineResponse2011Schema,
  InlineResponse202Schema,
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

export const authenticationHandler = new Hono()
  .put(
    '/authentication/appkey',
    describeRoute({
      description: 'Pass your app key to deactivate the key',
      operationId: 'auth_appkey_put',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse202Schema)) },
          },
          description: 'App key deactivated',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Deactivate app key',
      tags: ['authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ app_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authentication/appkey',
    describeRoute({
      description: 'Request a new app key by passing username and password for app account',
      operationId: 'auth_appkey_post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse201Schema)) },
          },
          description: 'app key created',
        },
      },
      security: [],
      summary: 'Request app key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          supportsYubikey: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse202Schema)) },
          },
          description: 'App key deactivated',
        },
      },
      security: [],
      summary: 'Compromise app key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ app_key: Type.String(), comments: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse2011Schema)) },
          },
          description: 'User Authenticated Sucessfully',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
          description: 'Access Denied',
        },
        '449': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_449Schema)) } },
          description: 'OTP required but not supplied. Please resubmit request with OTP',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Request auth key for user (login user)',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          otp: Type.Optional(Type.String()),
          deviceName: Type.Optional(Type.String()),
          identifierForVendor: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse202Schema)) },
          },
          description: 'Success',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
      },
      security: [{ app_key: [] }],
      summary: 'Deactivate auth key (logout)',
      tags: ['authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ auth_key: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse2011Schema)) },
          },
          description: 'User Authenticated Sucessfully',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
          description: 'Access Denied',
        },
        '449': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_449Schema)) } },
          description: 'OTP required but not supplied. Please resubmit request with OTP',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Request auth key for user (login user)',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          otp: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse202Schema)) },
          },
          description: 'Auth key marked as compromised and locked',
        },
        '401': { description: 'Invalid/Locked/Blocked/Compromised AppKey' },
      },
      security: [],
      summary: 'Compromise auth key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ auth_key: Type.String(), comments: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
          description: 'Access Denied',
        },
      },
      security: [{ auth_key: [] }],
      summary: 'Verifies YubiKey OTP for authenticated user',
      tags: ['authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ otp: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
