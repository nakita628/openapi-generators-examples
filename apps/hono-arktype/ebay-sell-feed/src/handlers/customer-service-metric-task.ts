import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateServiceMetricsTaskRequestSchema } from '../components'

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    sValidator(
      'query',
      type({
        'date_range?': 'string',
        'feed_type?': 'string',
        'limit?': 'string',
        'look_back_days?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_service_metric_task',
    sValidator('header', type({ 'accept-language': 'string' })),
    sValidator(
      'json',
      CreateServiceMetricsTaskRequestSchema.describe(
        'Request payload containing version, feedType, and optional filterCriteria.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer_service_metric_task/:task_id',
    sValidator('param', type({ task_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
