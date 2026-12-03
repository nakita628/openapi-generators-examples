import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a password reset token',
      tags: ['PasswordResetTokens'],
    }),
    validator('query', v.object({ email: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reset-password',
    describeRoute({
      description: 'Resets current user password.',
      operationId: 'resetPassword',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(NewPasswordSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Reset current user password',
      tags: ['PasswordResetTokens'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
