import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateServiceMetricsTaskRequestSchema,
  CustomerServiceMetricTaskCollectionSchema,
  ServiceMetricsTaskSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const customerServiceMetricTaskHandler = new Hono()
  .get(
    '/customer_service_metric_task',
    describeRoute({
      description:
        'Use this method to return an array of customer service metric tasks. You can limit the tasks returned by specifying a date range. </p> <p> <span class="tablenote"><strong>Note:</strong> You can pass in either the <code>look_back_days </code>or<code> date_range</code>, but not both.</span></p>',
      operationId: 'getCustomerServiceMetricTasks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CustomerServiceMetricTaskCollectionSchema)),
            },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
              '160005': {
                category: 'REQUEST',
                description:
                  "Both 'feed_type' and 'schedule_id' were provided. Please remove one of them.",
                domain: 'API_FEED',
              },
              '160006': {
                category: 'REQUEST',
                description: "The 'feed_type' {feedTypeValue} is invalid.",
                domain: 'API_FEED',
              },
              '160008': {
                category: 'REQUEST',
                description:
                  "Both 'look_back_days' and 'date_range' were provided. Please remove one of them.",
                domain: 'API_FEED',
              },
              '160009': {
                category: 'REQUEST',
                description:
                  "The format of the 'date_range' is invalid. The format for a date range is yyyy-MM-ddThh:mm:ss.SSSZ..yyyy-MM-ddThh:mm:ss.SSSZ.",
                domain: 'API_FEED',
              },
              '160010': {
                category: 'REQUEST',
                description: "The 'date_range' must be less than or equal to 90 days.",
                domain: 'API_FEED',
              },
              '160011': {
                category: 'REQUEST',
                description:
                  "The 'look_back_days' value must be greater than zero and less than or equal to 90.",
                domain: 'API_FEED',
              },
              '160012': {
                category: 'REQUEST',
                description:
                  "The 'limit' value must be greater than zero and less than or equal to 500.",
                domain: 'API_FEED',
              },
              '160013': {
                category: 'REQUEST',
                description: "The 'offset' value cannot be less than zero.",
                domain: 'API_FEED',
              },
              '160029': {
                category: 'REQUEST',
                description: "The 'offset' value must be a multiple of the 'limit' value.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': { description: 'Forbidden' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
      tags: ['customer_service_metric_task'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          date_range: Type.Optional(Type.String()),
          feed_type: Type.Optional(Type.String()),
          limit: Type.Optional(Type.String()),
          look_back_days: Type.Optional(Type.String()),
          offset: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customer_service_metric_task',
    describeRoute({
      description:
        '<p>Use this method to create a customer service metrics download task with filter criteria for the customer service metrics report. When using this method, specify the <strong>feedType</strong> and <strong>filterCriteria</strong> including both <strong>evaluationMarketplaceId</strong> and <strong>customerServiceMetricType</strong> for the report. The method returns the location response header containing the call URI to use with <strong>getCustomerServiceMetricTask</strong> to retrieve status and details on the task.</p><p>Only CURRENT Customer Service Metrics reports can be generated with the Sell Feed API. PROJECTED reports are not supported at this time. See the <a href="/api-docs/sell/analytics/resources/customer_service_metric/methods/getCustomerServiceMetric">getCustomerServiceMetric</a> method document in the Analytics API for more information about these two types of reports.</p><p><span class="tablenote"><strong>Note:</strong> Before calling this API, retrieve the summary of the seller\'s performance and rating for the customer service metric by calling <strong>getCustomerServiceMetric</strong> (part of the <a href="/api-docs/sell/analytics/resources/methods">Analytics API</a>). You can then populate the create task request fields with the values from the response. This technique eliminates failed tasks that request a report for a <strong>customerServiceMetricType</strong> and <strong>evaluationMarketplaceId</strong> that are without evaluation.</span></p>',
      operationId: 'createCustomerServiceMetricTask',
      responses: {
        '202': { description: 'Accepted' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160017': {
                category: 'REQUEST',
                description: "The 'feedType' is missing or invalid.",
                domain: 'API_FEED',
              },
              '160018': {
                category: 'REQUEST',
                description: "The 'schemaVersion' is invalid.",
                domain: 'API_FEED',
              },
              '160024': {
                category: 'REQUEST',
                description:
                  'You have reached the maximum number of feed tasks that can be queued or processed concurrently. Wait for current tasks to complete before adding tasks. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
              '160025': {
                category: 'REQUEST',
                description:
                  'You have exceeded the maximum number of feed tasks that can be created or processed in a given period (hour or day). Wait until the present period ends before adding tasks. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
              '164500': {
                category: 'REQUEST',
                description:
                  "The 'customerServiceMetricType' in 'filterCriteria' is not a valid type. Valid metric types are ITEM_NOT_AS_DESCRIBED or ITEM_NOT_RECEIVED.",
                domain: 'API_FEED',
              },
              '164501': {
                category: 'REQUEST',
                description:
                  "The 'evaluationMarketplaceId' in 'filterCriteria' is not a supported marketplace. For a complete list of the supported marketplace IDs, see the documentation.",
                domain: 'API_FEED',
              },
              '164502': {
                category: 'REQUEST',
                description:
                  "The 'listingCategories' in 'filterCriteria' or some part of the 'listingCategories' is invalid. {additionalInfo}",
                domain: 'API_FEED',
              },
              '164503': {
                category: 'REQUEST',
                description:
                  "The 'shippingRegions' in 'filterCriteria' or some part of the 'shippingRegions' is invalid. {additionalInfo}",
                domain: 'API_FEED',
              },
              '164504': {
                category: 'REQUEST',
                description: 'The Accept-Language header is missing or invalid.',
                domain: 'API_FEED',
              },
              '164505': {
                category: 'REQUEST',
                description: "The 'filterCriteria' is missing or invalid.",
                domain: 'API_FEED',
              },
              '164506': {
                category: 'REQUEST',
                description:
                  "The 'listingCategories' is not applicable to the 'customerServiceMetricType' {customerServiceMetricType} in 'filterCriteria'.",
                domain: 'API_FEED',
              },
              '164507': {
                category: 'REQUEST',
                description:
                  "The 'shippingRegions' is not applicable to the 'customerServiceMetricType' {customerServiceMetricType} in 'filterCriteria'.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': { description: 'Forbidden' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
      tags: ['customer_service_metric_task'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'accept-language': Type.String() }))),
    validator('json', toStandardSchemaV1(CreateServiceMetricsTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customer_service_metric_task/:task_id',
    describeRoute({
      description:
        '<p>Use this method to retrieve customer service metric task details for the specified task. The input is <strong>task_id</strong>.</p>',
      operationId: 'getCustomerServiceMetricTask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServiceMetricsTaskSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
              '160003': {
                category: 'REQUEST',
                description: 'Task {taskID} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '160001': {
                category: 'APPLICATION',
                description:
                  'There was a problem with an eBay internal system or process. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.analytics.readonly'] }],
      tags: ['customer_service_metric_task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
