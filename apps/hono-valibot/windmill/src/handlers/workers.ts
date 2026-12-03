import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workersHandler = new Hono()
  .get(
    '/workers/custom_tags',
    sValidator(
      'query',
      v.partial(
        v.object({
          show_workspace_restriction: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ping_since: v.pipe(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/exists_workers_with_tags',
    sValidator('query', v.object({ tags: v.string(), workspace: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/runnable_stats',
    sValidator(
      'query',
      v.partial(
        v.object({
          window_secs: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          worker_group: v.string(),
          workspace: v.string(),
          order_by: v.picklist(['total_duration', 'max_memory', 'cpu']),
          limit: v.pipe(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/queue_metrics_series',
    sValidator(
      'query',
      v.partial(
        v.object({
          window_secs: v.pipe(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_status', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_running_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/workspace_fairness_events', (c) => { throw new Error('Not implemented') })
