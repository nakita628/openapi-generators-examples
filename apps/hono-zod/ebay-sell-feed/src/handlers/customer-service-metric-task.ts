import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CreateServiceMetricsTaskRequestSchema } from '../components'

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    sValidator(
      'query',
      z.object({
        date_range: z.string().exactOptional(),
        feed_type: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_service_metric_task',
    sValidator('header', z.object({ 'accept-language': z.string() })),
    sValidator(
      'json',
      CreateServiceMetricsTaskRequestSchema.meta({
        description: 'Request payload containing version, feedType, and optional filterCriteria.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer_service_metric_task/:task_id',
    sValidator('param', z.object({ task_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
