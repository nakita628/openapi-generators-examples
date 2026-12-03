import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AuthorizationSchema,
  AuthorizationPostRequestSchema,
  AuthorizationUpdateRequestSchema,
  AuthorizationsSchema,
  ServerErrorResponse,
} from '../components'

export const authorizationsHandler = new Hono()
  .get(
    '/authorizations',
    describeRoute({
      operationId: 'GetAuthorizations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationsSchema)),
            },
          },
          description: 'A list of authorizations',
        },
        default: ServerErrorResponse,
      },
      summary: 'List all authorizations',
      tags: ['Authorizations'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userID: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authorizations',
    describeRoute({
      operationId: 'PostAuthorizations',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
            },
          },
          description: 'Authorization created',
        },
        '400': ServerErrorResponse,
        default: ServerErrorResponse,
      },
      summary: 'Create an authorization',
      tags: ['Authorizations'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthorizationPostRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'GetAuthorizationsID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
            },
          },
          description: 'Authorization details',
        },
        default: ServerErrorResponse,
      },
      summary: 'Retrieve an authorization',
      tags: ['Authorizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'DeleteAuthorizationsID',
      responses: { '204': { description: 'Authorization deleted' }, default: ServerErrorResponse },
      summary: 'Delete an authorization',
      tags: ['Authorizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authorizations/:authID',
    describeRoute({
      operationId: 'PatchAuthorizationsID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AuthorizationSchema)),
            },
          },
          description: 'The active or inactie authorization',
        },
        default: ServerErrorResponse,
      },
      summary: 'Update an authorization to be active or inactive',
      tags: ['Authorizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ authID: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthorizationUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
