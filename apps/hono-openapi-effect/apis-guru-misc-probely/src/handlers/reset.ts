import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: UsernameSchema }))),
  (c) => { throw new Error('Not implemented') },
)
