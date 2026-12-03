import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const webhooksHandler = new Hono().post(
  '/myWebhook',
  describeRoute({}),
  validator(
    'json',
    v.partial(
      v.object({
        type: v.string(),
        int: v.pipe(v.number(), v.integer(), v.gtValue(0), v.ltValue(100)),
        none: v.null(),
        arr: v.array(v.any()),
        either: v.nullable(v.string()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
