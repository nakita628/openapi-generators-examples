import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema, AccountProviderSchema, CreateLinkedAccountSchema } from '../components'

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

export const usersHandler = new Hono()
  .get(
    '/users/me',
    describeRoute({
      operationId: 'getAuthenticatedUser',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'User details',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get authenticated user',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/account-providers',
    describeRoute({
      operationId: 'getAvailableAccountProviders',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AccountProviderSchema))),
            },
          },
          description: 'Available account providers',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get available account providers',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/linked-accounts',
    describeRoute({
      operationId: 'linkAccount',
      responses: { '204': { description: 'Account linked successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Link account',
      tags: ['users'],
    }),
    validator('json', toStandardSchemaV1(CreateLinkedAccountSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/linked-accounts/:provider/:providerUserId',
    describeRoute({
      operationId: 'unlinkAccount',
      responses: { '204': { description: 'Account unlinked successfully' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Unlink account',
      tags: ['users'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ provider: Type.String(), providerUserId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/mfa/sms/enroll',
    describeRoute({
      operationId: 'enrollInSmsMfa',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'SMS MFA enrollment URL',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Enroll in SMS MFA',
      tags: ['users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
