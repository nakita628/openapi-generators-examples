import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeOrderListRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested too many batch operations',
        },
        default: GeneralErrorResponse,
      },
      summary:
        'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
      tags: ['Marketplaces - Orders V3 - Batches'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ changeOrderType: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeOrderListRequestV2Schema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ClearMerchantOrderInfoListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/batches/setMerchantOrderInfos',
    describeRoute({
      description: 'The purpose of this operation is to reduce the amount of request to the API.',
      operationId: 'SetMerchantOrderInfoListV3',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BatchOrderOperationResponseSchema)),
            },
          },
          description:
            'Succesfully received and processed batched operations. Please check response to see the status per operation.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetMerchantOrderInfoListRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Store could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ storeId: Schema.optionalKey(Schema.String) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListFullWithLinksSchema)),
            },
          },
          description: 'Successfully fetched the full list of Orders',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get a paginated list of all Orders with all Order and Order Item(s) properties',
      tags: ['Marketplaces - Orders V3 - List'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'accept-encoding': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/v3/list/light',
    describeRoute({
      deprecated: false,
      operationId: 'GetOrderListLightV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderListLightWithLinksSchema)),
            },
          },
          description: 'Successfully fetched the list of Orders',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not process request for given parameters values. Please check error message for more details.',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get a paginated list of all Orders without details',
      tags: ['Marketplaces - Orders V3 - List'],
    }),
    validator('json', Schema.toStandardSchemaV1(OrderListRequestSchema)),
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(OMReadyMarketplaceBusinessCodeResponseSchema),
              ),
            },
          },
          description: 'Successfully fetched current synchronization status',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Store could not be found',
        },
        default: GeneralErrorResponse,
      },
      tags: ['Marketplaces - Orders V3 - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountSynchronizationListSchema)),
            },
          },
          description:
            'Successfully fetched the list of MarketplaceBusinessCode ready for Order Management',
        },
        '304': _304NotModifiedResponse,
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Invalid store id',
        },
        default: GeneralErrorResponse,
      },
      tags: ['Marketplaces - Orders V3 - Global'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          storeIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Account Or beezUPOrderId could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceOrderId: Schema.optionalKey(Schema.String),
          beezUPOrderId: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderWithLinksSchema)),
            },
          },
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get full Order and Order Item(s) properties',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the meta information about the order (ETag, Last-Modified)',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not update Order merchant information. Please see body for more information.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "Clear an Order's merchant information",
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderHistorySchema)) },
          },
          description: 'Successfully fetched Order history',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "Get an Order's harvest and change history",
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChangeOrderReportingSchema)),
            },
          },
          description: 'Successfully fetched Order change reporting',
        },
        '304': _304NotModifiedResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: 'Get the order change reporting',
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          orderChangeExecutionUUID: Schema.String,
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description:
            'Could not update Order merchant information. Please see body for more information.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        default: GeneralErrorResponse,
      },
      summary: "Set an Order's merchant information",
      tags: ['Marketplaces - Orders V3 - Order'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SetMerchantOrderInfoRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description:
            'Invalid order change request, could not be send to the marketplace. Please check the body of this request.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
          description: 'Requested Order could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseMessageSchema)),
            },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marketplaceTechnicalCode: Schema.String,
          accountId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          beezUPOrderId: Schema.String.check(Schema.isUUID()),
          changeOrderType: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userName: Schema.String,
          testMode: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ChangeOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
