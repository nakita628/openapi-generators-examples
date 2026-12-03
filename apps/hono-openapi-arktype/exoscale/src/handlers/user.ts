import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserSchema, OperationSchema, IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    describeRoute({
      tags: ['user'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: "Update a User's IAM role",
      operationId: 'update-user-role',
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ 'role?': IamRoleSchema.describe('IAM Role') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/:id',
    describeRoute({
      tags: ['user'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete User',
      operationId: 'delete-user',
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user',
    describeRoute({
      tags: ['user'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(type({ 'users?': type(UserSchema).array() })) },
          },
        },
      },
      description: null,
      summary: 'List Users',
      operationId: 'list-users',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user',
    describeRoute({
      tags: ['user'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Create a User',
      operationId: 'create-user',
    }),
    validator(
      'json',
      type({
        email: type('string').describe('User Email'),
        'role?': IamRoleSchema.describe('IAM Role'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
