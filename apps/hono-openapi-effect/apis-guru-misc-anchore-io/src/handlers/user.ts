import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccessCredentialSchema,
  ApiErrorResponseSchema,
  CredentialListSchema,
  UserSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user',
    describeRoute({
      operationId: 'get_user',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: "User details for caller's user",
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      summary: 'List authenticated user info',
      tags: ['Identity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credentials',
    describeRoute({
      operationId: 'get_credentials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CredentialListSchema)),
            },
          },
          description: 'User credential listing',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      summary: 'Get current credential summary',
      tags: ['Identity'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/credentials',
    describeRoute({
      operationId: 'add_credential',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'Add a credential, overwritting if already exists',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
            },
          },
          description: 'Internal error',
        },
      },
      summary: 'add/replace credential',
      tags: ['Identity'],
    }),
    validator('json', Schema.toStandardSchemaV1(AccessCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
