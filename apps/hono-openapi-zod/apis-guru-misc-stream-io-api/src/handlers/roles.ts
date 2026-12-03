import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
          content: { 'application/json': { schema: resolver(ListRolesResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
          content: { 'application/json': { schema: resolver(CreateRoleResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
    validator('json', CreateRoleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:name',
    describeRoute({
      description: 'Deletes custom role',
      operationId: 'DeleteRole',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResponseSchema) } },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(APIErrorSchema) } },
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
