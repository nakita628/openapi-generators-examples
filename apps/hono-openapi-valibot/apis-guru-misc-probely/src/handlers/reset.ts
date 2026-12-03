import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UsernameSchema,
  BadRequestErrorMessageResponse,
  SuccessMessageResponse,
} from '../components'

export const resetHandler = new Hono().post(
  '/reset/',
  describeRoute({
    responses: { '200': SuccessMessageResponse, '400': BadRequestErrorMessageResponse },
    security: [],
    summary: 'Send reset password email',
    tags: ['Password Reset'],
  }),
  validator('json', v.object({ email: UsernameSchema })),
  (c) => { throw new Error('Not implemented') },
)
