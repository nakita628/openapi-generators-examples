import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  APIErrorSchema,
  CreateRoleRequestSchema,
  CreateRoleResponseSchema,
  ListRolesResponseSchema,
  ResponseSchema,
} from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'Lists all available roles',
      operationId: 'ListRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListRolesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'List roles',
      tags: ['Permissions V2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      description: 'Creates custom role',
      operationId: 'CreateRole',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreateRoleResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Create role',
      tags: ['Permissions V2'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreateRoleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:name',
    describeRoute({
      description: 'Deletes custom role',
      operationId: 'DeleteRole',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Bad request',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(APIErrorSchema)) },
          },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete role',
      tags: ['Permissions V2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
