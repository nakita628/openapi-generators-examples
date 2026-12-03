import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sessionConfigurationsHandler = new Hono()
  .get(
    '/session_configurations',
    sValidator('query', v.partial(v.object({ type: v.picklist(['mobile', 'web']) }))),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/session_configurations',
    sValidator('query', v.object({ type: v.picklist(['mobile', 'web']) })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        session_configuration: v.object({
          absolute_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
            v.description('Absolute session time to live in seconds'),
            v.metadata({ examples: [3600] }),
          ),
          idle_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(15552000)),
            v.description('Idle session time to live in seconds'),
            v.metadata({ examples: [600] }),
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/session_configurations',
    sValidator('query', v.object({ type: v.picklist(['mobile', 'web']) })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
