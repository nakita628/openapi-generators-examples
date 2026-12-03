import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional() }),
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
    validator('param', z.object({ id: z.uuid() })),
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
              schema: resolver(z.object({ users: z.array(UserSchema).exactOptional() })),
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
      z.object({
        email: z.string().meta({ description: 'User Email' }),
        role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
