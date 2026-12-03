import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseSchema, UpdateUserRequestSchema, UserSchema } from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      operationId: 'getAuthenticatedUser',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'successful operation',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Get the authenticated user',
      tags: ['user'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user',
    describeRoute({
      operationId: 'updateUser',
      responses: {
        '200': { description: 'Successful update operation' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Update a user',
      tags: ['user'],
    }),
    validator('json', Schema.toStandardSchemaV1(UpdateUserRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
