import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(v.object({ role: v.pipe(IamRoleSchema, v.description('IAM Role')) })),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ users: v.array(UserSchema) }))),
            },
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
      v.object({
        email: v.pipe(v.string(), v.description('User Email')),
        role: v.optional(v.pipe(IamRoleSchema, v.description('IAM Role'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
