import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      confpassword: z.intersection(
        z.any().meta({ description: 'New user password (confirmation)' }),
        PasswordSchema,
      ),
      password: z.intersection(z.any().meta({ description: 'New user password' }), PasswordSchema),
      token: EmailTokenSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
