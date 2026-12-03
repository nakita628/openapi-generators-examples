import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const licenseAllocationsHandler = new Hono().get(
  '/license_allocations',
  sValidator(
    'query',
    v.partial(
      v.object({
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  sValidator(
    'header',
    v.object({
      accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
      'content-type': v.optional(v.literal('application/json'), 'application/json'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
