import { Hono } from 'hono'
import { getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeHandler } from '../routes'

export const customerServiceMetricHandler = new Hono().get(
  '/customer_service_metric/:customer_service_metric_type/:evaluation_type',
  getCustomerServiceMetricCustomerServiceMetricTypeEvaluationTypeHandler(
    async (c, { param, query }) => { throw new Error('Not implemented') },
  ),
)
