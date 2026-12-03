import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workersHandler = new Hono()
  .get(
    '/workers/custom_tags',
    sValidator('query', z.object({ show_workspace_restriction: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/get_default_tags', (c) => { throw new Error('Not implemented') })
  .get('/workers/is_default_tags_per_workspace', (c) => { throw new Error('Not implemented') })
  .get('/workers/dev_workspace_isolation', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/list',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ping_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/exists_workers_with_tags',
    sValidator('query', z.object({ tags: z.string(), workspace: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/runnable_stats',
    sValidator(
      'query',
      z.object({
        window_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        worker_group: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        order_by: z.enum(['total_duration', 'max_memory', 'cpu']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/queue_metrics_series',
    sValidator(
      'query',
      z.object({
        window_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_status', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_running_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/workspace_fairness_events', (c) => { throw new Error('Not implemented') })
