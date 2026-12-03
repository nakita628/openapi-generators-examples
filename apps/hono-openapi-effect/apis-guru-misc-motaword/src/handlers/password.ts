import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, OperationStatusSchema, PasswordUpdateContentSchema } from '../components'

export const passwordHandler = new Hono().post(
  '/password',
  describeRoute({
    description:
      'Password should contain at least one uppercase, lowercase character and one number',
    operationId: 'updatePassword',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
          },
        },
        description: 'Successful operation',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'UserNotFound',
      },
    },
    summary: 'Update your account password',
    tags: ['User'],
  }),
  validator('json', Schema.toStandardSchemaV1(PasswordUpdateContentSchema)),
  (c) => { throw new Error('Not implemented') },
)
