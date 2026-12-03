import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmailTokenSchema,
  PasswordSchema,
  BadRequestErrorMessageResponse,
  SuccessMessageResponse,
} from '../components'

export const setpasswordHandler = new Hono().post(
  '/setpassword/',
  describeRoute({
    responses: { '200': SuccessMessageResponse, '400': BadRequestErrorMessageResponse },
    security: [],
    summary: 'Reset password after asking for a reset (with the token sent by email).\n',
    tags: ['Password Reset'],
  }),
  validator(
    'json',
    type({
      confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
        PasswordSchema,
      ),
      password: type(type('unknown').describe('New user password')).and(PasswordSchema),
      token: EmailTokenSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
