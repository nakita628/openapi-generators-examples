import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ApplicationSchema, UserSchema, WannabeUserSchema } from '../components'

export const usersHandler = new Hono()
  .post(
    '/users',
    describeRoute({
      operationId: 'postUsers',
      responses: { '200': { description: 'createUser\ncreateUserFromForm' } },
      tags: ['all', 'users'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invitationKey: Schema.optionalKey(Schema.String),
          addonBetaInvitationKey: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          pass: Schema.optionalKey(Schema.String),
          url_next: Schema.optionalKey(Schema.String),
          terms: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WannabeUserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    describeRoute({
      operationId: 'getUsersId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'getUser',
        },
      },
      tags: ['all', 'users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/applications',
    describeRoute({
      operationId: 'getUsersIdApplications',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema))),
            },
          },
          description: 'getApplications',
        },
      },
      tags: ['all', 'applications', 'users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId/git-info',
    describeRoute({
      operationId: 'getUsersUserIdGitInfo',
      responses: { '200': { description: 'getGitInfo' } },
      tags: ['all', 'users'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
