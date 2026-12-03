import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateServiceMetricsTaskRequestSchema } from '../components'

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    sValidator(
      'query',
      v.partial(
        v.object({
          date_range: v.string(),
          feed_type: v.string(),
          limit: v.string(),
          look_back_days: v.string(),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_service_metric_task',
    sValidator('header', v.object({ 'accept-language': v.string() })),
    sValidator(
      'json',
      v.pipe(
        CreateServiceMetricsTaskRequestSchema,
        v.description('Request payload containing version, feedType, and optional filterCriteria.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer_service_metric_task/:task_id',
    sValidator('param', v.object({ task_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
