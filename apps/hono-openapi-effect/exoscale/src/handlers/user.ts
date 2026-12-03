import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UserSchema, OperationSchema, IamRoleSchema } from '../components'

export const userHandler = new Hono()
  .put(
    '/user/:id',
    describeRoute({
      tags: ['user'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: "Update a User's IAM role",
      operationId: 'update-user-role',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Delete User',
      operationId: 'delete-user',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
                ),
              ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: null,
      summary: 'Create a User',
      operationId: 'create-user',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({ description: 'User Email' }),
          role: Schema.optionalKey(IamRoleSchema.annotate({ description: 'IAM Role' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
