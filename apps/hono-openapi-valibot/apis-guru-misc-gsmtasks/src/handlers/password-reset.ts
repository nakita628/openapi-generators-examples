import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PasswordResetSchema } from '../components'

export const passwordResetHandler = new Hono().post(
  '/password_reset/',
  describeRoute({
    operationId: 'password_reset_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(PasswordResetSchema) },
          'application/xlsx; version=2.4.13': { schema: resolver(PasswordResetSchema) },
        },
        description: '',
      },
    },
    tags: ['password_reset'],
  }),
  validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  validator('json', PasswordResetSchema),
  validator('form', PasswordResetSchema),
  (c) => { throw new Error('Not implemented') },
)
