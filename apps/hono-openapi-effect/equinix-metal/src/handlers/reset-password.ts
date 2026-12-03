import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema, NewPasswordSchema } from '../components'

export const resetPasswordHandler = new Hono()
  .post(
    '/reset-password',
    describeRoute({
      description: 'Creates a password reset token',
      operationId: 'createPasswordResetToken',
      responses: {
        '201': { description: 'created' },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a password reset token',
      tags: ['PasswordResetTokens'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reset-password',
    describeRoute({
      description: 'Resets current user password.',
      operationId: 'resetPassword',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(NewPasswordSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unauthorized',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'unprocessable entity',
        },
      },
      summary: 'Reset current user password',
      tags: ['PasswordResetTokens'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
