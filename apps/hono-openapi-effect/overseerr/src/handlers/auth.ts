import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema } from '../components'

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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String }))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String, password: Schema.String })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.annotate({
            jsonSchemaExamples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ password: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
