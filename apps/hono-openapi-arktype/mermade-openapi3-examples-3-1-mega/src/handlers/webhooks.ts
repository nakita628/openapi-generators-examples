import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const webhooksHandler = new Hono().post(
  '/myWebhook',
  describeRoute({}),
  validator(
    'json',
    type({
      'type?': 'string',
      'int?': 'number.integer > 0 & number.integer < 100',
      'none?': 'null',
      'arr?': 'unknown[]',
      'either?': 'string | null',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
