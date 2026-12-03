import { Elysia, t } from 'elysia'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  CustomerServiceMetricsFilterCriteriaSchema,
  ServiceMetricsTaskSchema,
} from '../../components/schemas'
import { CustomerServiceMetricTaskModel } from './model'

export const customerServiceMetricTask = new Elysia()
  .model({
    CreateServiceMetricsTaskRequest: CreateServiceMetricsTaskRequestSchema,
    CustomerServiceMetricTaskCollection: CustomerServiceMetricTaskCollectionSchema,
    CustomerServiceMetricsFilterCriteria: CustomerServiceMetricsFilterCriteriaSchema,
    ServiceMetricsTask: ServiceMetricsTaskSchema,
  })
  .get('/customer_service_metric_task', ({ query }) => { throw new Error('Not implemented') }, {
    query: CustomerServiceMetricTaskModel.getCustomerServiceMetricTasksQuery,
    response: {
      200: 'CustomerServiceMetricTaskCollection',
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['customer_service_metric_task'],
      description:
        'Use this method to return an array of customer service metric tasks. You can limit the tasks returned by specifying a date range. </p> <p> <span class="tablenote"><strong>Note:</strong> You can pass in either the <code>look_back_days </code>or<code> date_range</code>, but not both.</span></p>',
      operationId: 'getCustomerServiceMetricTasks',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    },
  })
  .post('/customer_service_metric_task', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CustomerServiceMetricTaskModel.createCustomerServiceMetricTaskHeaders,
    body: 'CreateServiceMetricsTaskRequest',
    response: { 202: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void() },
    detail: {
      tags: ['customer_service_metric_task'],
      description:
        '<p>Use this method to create a customer service metrics download task with filter criteria for the customer service metrics report. When using this method, specify the <strong>feedType</strong> and <strong>filterCriteria</strong> including both <strong>evaluationMarketplaceId</strong> and <strong>customerServiceMetricType</strong> for the report. The method returns the location response header containing the call URI to use with <strong>getCustomerServiceMetricTask</strong> to retrieve status and details on the task.</p><p>Only CURRENT Customer Service Metrics reports can be generated with the Sell Feed API. PROJECTED reports are not supported at this time. See the <a href="/api-docs/sell/analytics/resources/customer_service_metric/methods/getCustomerServiceMetric">getCustomerServiceMetric</a> method document in the Analytics API for more information about these two types of reports.</p><p><span class="tablenote"><strong>Note:</strong> Before calling this API, retrieve the summary of the seller\'s performance and rating for the customer service metric by calling <strong>getCustomerServiceMetric</strong> (part of the <a href="/api-docs/sell/analytics/resources/methods">Analytics API</a>). You can then populate the create task request fields with the values from the response. This technique eliminates failed tasks that request a report for a <strong>customerServiceMetricType</strong> and <strong>evaluationMarketplaceId</strong> that are without evaluation.</span></p>',
      operationId: 'createCustomerServiceMetricTask',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    },
  })
  .get('/customer_service_metric_task/:task_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CustomerServiceMetricTaskModel.getCustomerServiceMetricTaskParams,
    response: {
      200: 'ServiceMetricsTask',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['customer_service_metric_task'],
      description:
        '<p>Use this method to retrieve customer service metric task details for the specified task. The input is <strong>task_id</strong>.</p>',
      operationId: 'getCustomerServiceMetricTask',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
    },
  })
