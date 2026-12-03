import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'json',
    v.object({
      defaults: v.optional(
        v.partial(
          v.object({
            body: v.record(v.string(), v.any()),
            headers: v.record(v.string(), v.any()),
            method: v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            path: v.pipe(v.string(), v.regex(/^\//)),
          }),
        ),
      ),
      requests: v.array(
        v.object({
          body: v.optional(v.record(v.string(), v.any())),
          headers: v.optional(v.record(v.string(), v.any())),
          method: v.optional(
            v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
          ),
          path: v.pipe(v.string(), v.regex(/^\//)),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
