import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CreateServiceMetricsTaskRequestSchema } from '../components'

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    tbValidator(
      'query',
      Type.Object({
        date_range: Type.Optional(Type.String()),
        feed_type: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        look_back_days: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_service_metric_task',
    tbValidator('header', Type.Object({ 'accept-language': Type.String() })),
    tbValidator('json', CreateServiceMetricsTaskRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer_service_metric_task/:task_id',
    tbValidator('param', Type.Object({ task_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
