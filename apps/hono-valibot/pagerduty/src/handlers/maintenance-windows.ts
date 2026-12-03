import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { MaintenanceWindowSchema } from '../components'

export const maintenanceWindowsHandler = new Hono()
  .get(
    '/maintenance_windows',
    sValidator(
      'query',
      v.object({
        query: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        'team_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        'service_ids[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'include[]': v.optional(v.picklist(['teams', 'services', 'users'])),
        filter: v.optional(v.picklist(['past', 'future', 'ongoing', 'open', 'all'])),
      }),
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
  .post(
    '/maintenance_windows',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
        from: v.pipe(v.string(), v.email()),
      }),
    ),
    sValidator('json', v.object({ maintenance_window: MaintenanceWindowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/maintenance_windows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ 'include[]': v.picklist(['teams', 'services', 'users']) })),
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
  .put(
    '/maintenance_windows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator('json', v.object({ maintenance_window: MaintenanceWindowSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/maintenance_windows/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
