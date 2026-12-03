import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PasswordResetConfirmSchema } from '../components'

export const passwordResetConfirmHandler = new Hono().post(
  '/password_reset_confirm/',
  describeRoute({
    operationId: 'password_reset_confirm_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(PasswordResetConfirmSchema) },
          'application/xlsx; version=2.4.13': { schema: resolver(PasswordResetConfirmSchema) },
        },
        description: '',
      },
    },
    tags: ['password_reset_confirm'],
  }),
  validator('query', type({ 'format?': "'json' | 'xlsx'" })),
  validator('json', PasswordResetConfirmSchema),
  validator('form', PasswordResetConfirmSchema),
  (c) => { throw new Error('Not implemented') },
)
