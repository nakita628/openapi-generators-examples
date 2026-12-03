import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  _403Schema,
  _449Schema,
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

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
    describeRoute({
      deprecated: true,
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'authkey_get',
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
  .put(
    '/authkey',
    describeRoute({
      deprecated: true,
      description: 'Deactivate auth key for user logging them out of your application',
      operationId: 'authkey_put',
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
    '/authkey',
    describeRoute({
      deprecated: true,
      description:
        'Obtain auth key for user that has provided their username and password to login to your app. (or to obtain an auth key for a script like IFTTT)',
      operationId: 'authkey_post',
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
    '/authkey',
    describeRoute({
      deprecated: true,
      description: 'Mark user auth key as compromised',
      operationId: 'authkey_patch',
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
