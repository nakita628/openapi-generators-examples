import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema } from '../components'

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

export const authHandler = new Hono()
  .get(
    '/auth/me',
    describeRoute({
      summary: 'Get logged-in user',
      description: 'Returns the currently logged-in user.',
      tags: ['auth', 'users'],
      responses: {
        '200': {
          description: 'Object containing the logged-in user in JSON',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/plex',
    describeRoute({
      summary: 'Sign in using a Plex token',
      description:
        'Takes an `authToken` (Plex token) to log the user in. Generates a session cookie for use in further requests. If the user does not exist, and there are no other users, then a user will be created with full admin privileges. If a user logs in with access to the main Plex server, they will also have an account created, but without any permissions.',
      security: [],
      tags: ['auth'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ authToken: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/local',
    describeRoute({
      summary: 'Sign in using a local account',
      description:
        'Takes an `email` and a `password` to log the user in. Generates a session cookie for use in further requests.',
      security: [],
      tags: ['auth'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ email: Type.String(), password: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/logout',
    describeRoute({
      summary: 'Sign out and clear session cookie',
      description:
        'Completely clear the session cookie and associated values, effectively signing the user out.',
      tags: ['auth'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ examples: ['ok'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset-password',
    describeRoute({
      summary: 'Send a reset password email',
      description: 'Sends a reset password email to the email if the user exists',
      security: [],
      tags: ['users'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ examples: ['ok'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(Type.Object({ email: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/reset-password/:guid',
    describeRoute({
      summary: 'Reset the password for a user',
      description: 'Resets the password for a user if the given guid is connected to a user',
      security: [],
      tags: ['users'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ examples: ['ok'] })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ guid: Type.String({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ password: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
