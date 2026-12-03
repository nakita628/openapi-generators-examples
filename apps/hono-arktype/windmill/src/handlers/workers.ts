import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workersHandler = new Hono()
  .get(
    '/workers/custom_tags',
    sValidator(
      'query',
      type({
        'show_workspace_restriction?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/get_default_tags', (c) => { throw new Error('Not implemented') })
  .get('/workers/is_default_tags_per_workspace', (c) => { throw new Error('Not implemented') })
  .get('/workers/dev_workspace_isolation', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/list',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ping_since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/exists_workers_with_tags',
    sValidator('query', type({ tags: 'string', 'workspace?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/runnable_stats',
    sValidator(
      'query',
      type({
        'window_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'worker_group?': 'string',
        'workspace?': 'string',
        'order_by?': "'total_duration' | 'max_memory' | 'cpu'",
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/queue_metrics_series',
    sValidator(
      'query',
      type({
        'window_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_status', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_running_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/workspace_fairness_events', (c) => { throw new Error('Not implemented') })
