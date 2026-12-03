import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountSynchronizationListSchema,
  BatchOrderOperationResponseSchema,
  ChangeOrderListRequestSchema,
  ChangeOrderListRequestV2Schema,
  ChangeOrderReportingSchema,
  ChangeOrderRequestSchema,
  ClearMerchantOrderInfoListRequestSchema,
  ErrorResponseMessageSchema,
  OMReadyMarketplaceBusinessCodeResponseSchema,
  OrderHistorySchema,
  OrderListFullWithLinksSchema,
  OrderListLightWithLinksSchema,
  OrderListRequestSchema,
  OrderWithLinksSchema,
  SetMerchantOrderInfoListRequestSchema,
  SetMerchantOrderInfoRequestSchema,
  _304NotModifiedResponse,
  _412PreConditionFailedResponse,
  GeneralErrorResponse,
} from '../components'

export const ordersHandler = new Hono()
  .post(
    '/orders/v3/batches/changeOrders',
    describeRoute({
      deprecated: false,
      description:
        'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
      operationId: 'ChangeOrderListV3',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(BatchOrderOperationResponseSchema) } },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
      tags: ['Marketplaces - Orders V3 - Batches'],
    }),
    validator(
      'query',
      v.object({
        userName: v.string(),
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ChangeOrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/changeOrders/:changeOrderType',
    describeRoute({
      deprecated: false,
      description:
        'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
      operationId: 'ChangeOrderListV2',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(BatchOrderOperationResponseSchema) } },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
      tags: ['Marketplaces - Orders V3 - Batches'],
    }),
    validator('param', v.object({ changeOrderType: v.string() })),
    validator(
      'query',
      v.object({
        userName: v.string(),
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ChangeOrderListRequestV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/clearMerchantOrderInfos',
    describeRoute({
      deprecated: false,
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      operationId: 'ClearMerchantOrderInfoListV3',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(BatchOrderOperationResponseSchema) } },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        "Send a batch of operations to clear an Order's merchant information (max 100 items per call)",
      tags: ['Marketplaces - Orders V3 - Batches'],
    }),
    validator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ClearMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/setMerchantOrderInfos',
    describeRoute({
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      operationId: 'SetMerchantOrderInfoListV3',
      responses: {
        '202': {
          content: { 'application/json': { schema: resolver(BatchOrderOperationResponseSchema) } },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        "Send a batch of operations to set an Order's merchant information  (max 100 items per call)",
      tags: ['Marketplaces - Orders V3 - Batches'],
    }),
    validator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SetMerchantOrderInfoListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/harvest',
    describeRoute({
      deprecated: false,
      operationId: 'HarvestAllV3',
      responses: {
        '202': {
          description: 'Successfully sent harvest request to all marketplaces',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Store could not be found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Failed to send harvest request because allowed rate limits have been exceeded',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: 'Send harvest request to all your marketplaces',
      tags: ['Marketplaces - Orders V3 - Global'],
    }),
    validator('query', v.partial(v.object({ storeId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/list/full',
    describeRoute({
      deprecated: false,
      description:
        'The purpose of this operation is to reduce the amount of request to the API.\\\n\\\nPrevious implmentation of this feature only returned a partial (light) version of the Orders. The purpose of this API is to reduce the number of incoming requests by returning the complete (full) Order and Order Item(s) properties.\n',
      operationId: 'GetOrderListFullV3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderListFullWithLinksSchema) } },
          description: 'Successfully fetched the full list of Orders',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get a paginated list of all Orders with all Order and Order Item(s) properties',
      tags: ['Marketplaces - Orders V3 - List'],
    }),
    validator('header', v.object({ 'accept-encoding': v.string() })),
    validator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/list/light',
    describeRoute({
      deprecated: false,
      operationId: 'GetOrderListLightV3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderListLightWithLinksSchema) } },
          description: 'Successfully fetched the list of Orders',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get a paginated list of all Orders without details',
      tags: ['Marketplaces - Orders V3 - List'],
    }),
    validator('json', OrderListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
    describeRoute({
      description: 'Get the list of MarketplaceBusinessCode ready for Order Management',
      operationId: 'GetOrderManagementReadyMarketplaceBusinessCode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(OMReadyMarketplaceBusinessCodeResponseSchema) },
          },
          description: 'Successfully fetched current synchronization status',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Store could not be found',
        },
        default: GeneralErrorResponse,
      },
      tags: ['Marketplaces - Orders V3 - Global'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          storeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'accept-language': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/status',
    describeRoute({
      description:
        'Get current synchronization status between your marketplaces and BeezUP accounts',
      operationId: 'GetMarketplaceAccountsSynchronizationV3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountSynchronizationListSchema) } },
          description:
            'Successfully fetched the list of MarketplaceBusinessCode ready for Order Management',
        },
        '304': _304NotModifiedResponse,
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Invalid store id',
        },
        default: GeneralErrorResponse,
      },
      tags: ['Marketplaces - Orders V3 - Global'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          storeIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/harvest',
    describeRoute({
      deprecated: false,
      operationId: 'HarvestAccount',
      responses: {
        '202': {
          description: 'Successfully sent Order harvest request',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Account Or beezUPOrderId could not be found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Failed to send harvest request because allowed rate limits have been exceeded',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: 'Send harvest request for an Account',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(v.object({ marketplaceOrderId: v.string(), beezUPOrderId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    describeRoute({
      deprecated: false,
      operationId: 'GetOrderV3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderWithLinksSchema) } },
          description: 'Successfully fetched Order and Order Item(s) properties',
          headers: {
            ETag: {
              description:
                'ETag value to identify the current version of requested Order\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
              schema: { type: 'string' },
            },
            'Last-Modified': {
              description:
                'Last modification UTC date of the order\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
              schema: { format: 'date-time', type: 'string' },
            },
          },
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get full Order and Order Item(s) properties',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId',
    describeRoute({
      deprecated: false,
      description:
        'The purpose of this operation is to reduce the bandwith usage by getting just the meta information about the order (ETag, Last-Modified) with the body.\nThis could be useful\n',
      operationId: 'HeadOrderV3',
      responses: {
        '200': {
          description: 'Successfully fetched Order and Order Item(s) properties',
          headers: {
            ETag: {
              description:
                'ETag value to identify the current version of requested Order\\\nFor more details go to this link: http://tools.ietf.org/html/rfc7232#section-2.3\n',
              schema: { type: 'string' },
            },
            'Last-Modified': {
              description:
                'Last modification UTC date of the order\\\nFor more details go to this link: https://tools.ietf.org/html/rfc7232#section-2.2\n',
              schema: { format: 'date-time', type: 'string' },
            },
          },
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the meta information about the order (ETag, Last-Modified)',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'if-none-match': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/clearMerchantOrderInfo',
    describeRoute({
      deprecated: false,
      operationId: 'ClearMerchantOrderInfoV3',
      responses: {
        '202': { description: 'Clear Order merchant order info accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Could not update Order merchant information. Please see body for more information.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "Clear an Order's merchant information",
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/harvest',
    describeRoute({
      deprecated: false,
      operationId: 'HarvestOrderV3',
      responses: {
        '202': {
          description: 'Successfully sent Order harvest request',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Failed to send harvest request because allowed rate limits have been exceeded',
          headers: {
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        default: GeneralErrorResponse,
      },
      summary: 'Send harvest request for a single Order',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history',
    describeRoute({
      deprecated: false,
      operationId: 'GetOrderHistoryV3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderHistorySchema) } },
          description: 'Successfully fetched Order history',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "Get an Order's harvest and change history",
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/history/:orderChangeExecutionUUID',
    describeRoute({
      deprecated: false,
      description: 'This operation will help you to know the status of your order change operation',
      operationId: 'GetOrderChangeReportingV3',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChangeOrderReportingSchema) } },
          description: 'Successfully fetched Order change reporting',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the order change reporting',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        orderChangeExecutionUUID: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/setMerchantOrderInfo',
    describeRoute({
      deprecated: false,
      operationId: 'SetMerchantOrderInfoV3',
      responses: {
        '202': { description: 'Set Order merchant order info accepted' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Could not update Order merchant information. Please see body for more information.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "Set an Order's merchant information",
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', SetMerchantOrderInfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/:marketplaceTechnicalCode/:accountId/:beezUPOrderId/:changeOrderType',
    describeRoute({
      deprecated: false,
      operationId: 'ChangeOrderV3',
      responses: {
        '202': {
          description: 'Order change request accepted',
          headers: {
            Location: {
              description:
                'Indicate the address you should follow to know the status of your order change operation',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Invalid order change request, could not be send to the marketplace. Please check the body of this request.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description: 'Requested Order could not be found',
        },
        '409': {
          content: { 'application/json': { schema: resolver(ErrorResponseMessageSchema) } },
          description:
            'Already processing a change request for this Order.\\\nPlease refresh your clients Order information and retry later.\n',
          headers: {
            Location: {
              description:
                'Indicate the address you should follow to know the status of the existing order change operation',
              schema: { type: 'string' },
            },
            'Retry-After': {
              description:
                'Indicates the duration in seconds to wait to be able to make this request again',
              schema: { type: 'integer' },
            },
          },
        },
        '412': _412PreConditionFailedResponse,
        default: GeneralErrorResponse,
      },
      summary: 'Change your marketplace Order Information (accept, ship, etc.)',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        changeOrderType: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        userName: v.string(),
        testMode: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator('json', ChangeOrderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
