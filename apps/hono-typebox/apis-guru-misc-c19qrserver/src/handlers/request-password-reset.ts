import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const requestPasswordResetHandler = new Hono().post(
  '/requestPasswordReset',
  tbValidator(
    'json',
    Type.Object({
      email: Type.Optional(
        Type.String({
          description: 'The user whose password you want to reset',
          examples: ['user@example.com'],
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
