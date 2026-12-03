import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import {
  APIErrorSchema,
  GetCustomPermissionResponseSchema,
  ListPermissionsResponseSchema,
} from '../components'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    describeRoute({
      description: 'Lists all available permissions',
      operationId: 'ListPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListPermissionsResponseSchema)),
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
      summary: 'List permissions',
      tags: ['Permissions V2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permissions/:id',
    describeRoute({
      description: 'Gets custom permission',
      operationId: 'GetPermission',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetCustomPermissionResponseSchema)),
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
      summary: 'Get permission',
      tags: ['Permissions V2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
