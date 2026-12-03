import { Hono } from 'hono'
import {
  getCustomerServiceMetricTaskHandler,
  postCustomerServiceMetricTaskHandler,
  getCustomerServiceMetricTaskTaskIdHandler,
} from '../routes'

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    getCustomerServiceMetricTaskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/customer_service_metric_task',
    postCustomerServiceMetricTaskHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/customer_service_metric_task/:task_id',
    getCustomerServiceMetricTaskTaskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
