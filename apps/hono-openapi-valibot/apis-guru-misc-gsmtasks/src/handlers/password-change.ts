import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { PasswordChangeSchema } from '../components'

export const passwordChangeHandler = new Hono().post(
  '/password_change/',
  describeRoute({
    operationId: 'password_change_create',
    responses: {
      '201': {
        content: {
          'application/json; version=2.4.13': { schema: resolver(PasswordChangeSchema) },
          'application/xlsx; version=2.4.13': { schema: resolver(PasswordChangeSchema) },
        },
        description: '',
      },
    },
    security: [{ tokenAuth: [] }],
    tags: ['password_change'],
  }),
  validator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  validator('json', PasswordChangeSchema),
  validator('form', PasswordChangeSchema),
  (c) => { throw new Error('Not implemented') },
)
