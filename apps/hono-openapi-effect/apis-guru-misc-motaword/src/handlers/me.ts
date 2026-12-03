import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, UserSchema, UserUpdateContentSchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      description:
        'Get your user information, including client, corporate account and vendor account information.',
      operationId: 'getMe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'User summary',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound',
        },
      },
      summary: 'View your account info',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/me',
    describeRoute({
      operationId: 'updateMe',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'User info',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UserNotFound',
        },
      },
      summary: 'Update your account info',
      tags: ['User'],
    }),
    validator('json', Schema.toStandardSchemaV1(UserUpdateContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
