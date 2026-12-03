import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EmailTokenSchema,
  BadRequestErrorMessageResponse,
  SuccessMessageResponse,
} from '../components'

export const checkHandler = new Hono().post(
  '/check/',
  describeRoute({
    responses: { '200': SuccessMessageResponse, '400': BadRequestErrorMessageResponse },
    security: [],
    summary: 'Check validity of password reset token',
    tags: ['Password Reset'],
  }),
  validator('json', v.object({ token: EmailTokenSchema })),
  (c) => { throw new Error('Not implemented') },
)
