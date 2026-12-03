import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateOrderTaskRequestSchema,
  OrderTaskSchema,
  OrderTaskCollectionSchema,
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

export const orderTaskHandler = new Hono()
  .get(
    '/order_task',
    describeRoute({
      description:
        'This method returns the details and status for an array of order tasks based on a specified <strong>feed_type</strong> or <strong>schedule_id</strong>. Specifying both <strong>feed_type</strong> and <strong>schedule_id</strong> results in an error. Since schedules are based on feed types, you can specify a schedule (<strong>schedule_id</strong>) that returns the needed <strong>feed_type</strong>.<br /><br />If specifying the <strong>feed_type</strong>, limit which order tasks are returned by specifying filters such as the creation date range or period of time using <strong>look_back_days</strong>. <br /><br />If specifying a <strong>schedule_id</strong>, the schedule template (that the <strong>schedule_id</strong> is based on) determines which order tasks are returned (see <strong>schedule_id</strong> for additional information). Each <strong>schedule_id</strong> applies to one <strong>feed_type</strong>.',
      operationId: 'getOrderTasks',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderTaskCollectionSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '160004': {
                category: 'REQUEST',
                description: "You must submit either a 'feed_type' or 'schedule_id'.",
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
              '160007': {
                category: 'REQUEST',
                description: "The 'schedule_id' {scheduleID} is invalid.",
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
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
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
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.fulfillment'] }],
      tags: ['order_task'],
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
          schedule_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/order_task',
    describeRoute({
      description:
        'This method creates an order download task with filter criteria for the order report. When using this method, specify the <b> feedType</b>, <b> schemaVersion</b>, and <b> filterCriteria</b> for the report. The method returns the <b> location</b> response header containing the getOrderTask call URI to retrieve the order task you just created. The URL includes the eBay-assigned task ID, which you can use to reference the order task. <br /><br />To retrieve the status of the task, use the <b> getOrderTask</b> method to retrieve a single task ID or the <b>getOrderTasks</b> method to retrieve multiple order task IDs.<p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p><p>The following list contains this method\'s authorization scope and its corresponding feed type:<ul><li>https://api.ebay.com/oauth/api_scope/sell.fulfillment: LMS_ORDER_REPORT</li></ul> </p><p>For details about how this method is used, see <a href="/api-docs/sell/static/feed/general-feed-tasks.html">General feed types</a> in the Selling Integration Guide. <p> <span class="tablenote"><strong>Note:</strong> At this time, the <strong>createOrderTask</strong> method only supports order creation date filters and not modified order date filters. Do not include the <strong>modifiedDateRange</strong> filter in your request payload.</span></p>',
      operationId: 'createOrderTask',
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
              '160019': {
                category: 'REQUEST',
                description: "The 'filterCriteria' is invalid. {additionalInfo}",
                domain: 'API_FEED',
              },
              '160027': {
                category: 'REQUEST',
                description: 'The X-EBAY-C-MARKETPLACE-ID header is missing or invalid.',
                domain: 'API_FEED',
              },
              '160030': {
                category: 'REQUEST',
                description:
                  'This resource is not applicable for the feed type {feedTypeValue}. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
              '160022': {
                category: 'REQUEST',
                description:
                  'You are not allowed to access this resource. Contact eBay Developer Technical Support for assistance.',
                domain: 'API_FEED',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '160024': {
                category: 'BUSINESS',
                description:
                  'You have reached the maximum number of feed tasks that can be queued or processed concurrently. Wait for current tasks to complete before adding tasks. For more information, see the documentation for this API.',
                domain: 'API_FEED',
              },
              '160025': {
                category: 'BUSINESS',
                description:
                  'You have exceeded the maximum number of records or tasks that can be created or processed in the period (hourly or daily). Wait until the present period ends before trying again. Please reference the API documentation for more information.',
                domain: 'API_FEED',
              },
            },
          },
        },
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
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.fulfillment'] }],
      tags: ['order_task'],
    }),
    validator('json', toStandardSchemaV1(CreateOrderTaskRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/order_task/:task_id',
    describeRoute({
      description:
        'This method retrieves the task details and status of the specified task. The input is <strong>task_id</strong>. <p>For details about how this method is used, see <a href="/api-docs/sell/static/orders/generating-and-retrieving-order-reports.html">Working with Order Feeds</a> in the Selling Integration Guide.  </p>',
      operationId: 'getOrderTask',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OrderTaskSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '403': {
          description: 'Forbidden',
          'x-response-codes': {
            errors: {
              '160002': {
                category: 'REQUEST',
                description:
                  "The authentication scope {scope} is incorrect for 'feed_type' {feedType}. Refer to documentation for details about the scopes.",
                domain: 'API_FEED',
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          'x-response-codes': {
            errors: {
              '160003': {
                category: 'REQUEST',
                description: 'Task {taskID} does not exist.',
                domain: 'API_FEED',
              },
            },
          },
        },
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
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.fulfillment'] }],
      tags: ['order_task'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ task_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
