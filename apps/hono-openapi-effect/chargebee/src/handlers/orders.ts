import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  OrderSchema,
} from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders',
    describeRoute({
      tags: ['orders'],
      summary: 'List orders',
      description: 'This API is used to retrieve a list of all the available orders.\n',
      operationId: 'list_orders',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    list: Schema.Array(
                      Schema.Struct({
                        order: OrderSchema.annotate({
                          description: 'Resource object representing order',
                        }),
                      }).annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({ jsonSchemaExamples: [null] }),
                    next_offset: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 1000, {
                          expected: 'a string of at most 1000 characters',
                        }),
                      ).annotate({
                        description:
                          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                        jsonSchemaExamples: [null],
                      }),
                    ),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [null] }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          include_deleted: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
          exclude_deleted_credit_notes: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['890'], jsonSchemaDeprecated: false }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['INVOICE_982'], jsonSchemaDeprecated: false }),
          ),
          subscription_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]).annotate({
                  description:
                    "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]).annotate({
                  description:
                    "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]).annotate({
                  description:
                    "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals([
                  'new',
                  'processing',
                  'complete',
                  'cancelled',
                  'voided',
                  'queued',
                  'awaiting_shipment',
                  'on_hold',
                  'delivered',
                  'shipped',
                  'partially_delivered',
                  'returned',
                ]).annotate({
                  description:
                    "* `new` - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* `processing` - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* `complete` - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* `cancelled` - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* `voided` - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* `queued` - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* `awaiting_shipment` - The order has been picked up by an integration system, and synced to a shipping management platform\n* `on_hold` - The order is paused from being processed.\n* `delivered` - The order has been delivered to the customer.\n* `shipped` - The order has moved from order management system to a shipping system.\n* `partially_delivered` - The order has been partially delivered to the customer.\n* `returned` - The order has been returned after delivery.",
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['queued'], jsonSchemaDeprecated: false }),
          ),
          shipping_date: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          shipped_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          order_type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['manual', 'system_generated']).annotate({
                  description:
                    "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['manual', 'system_generated']).annotate({
                  description:
                    "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['manual', 'system_generated']).annotate({
                  description:
                    "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['manual', 'system_generated']).annotate({
                  description:
                    "* `manual` - The order has been created by the the user using Chargebee's legacy order management system.\n* `system_generated` - The order has been created by Chargebee automatically based on the preferences set by the user.",
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['system_generated'], jsonSchemaDeprecated: false }),
          ),
          order_date: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          paid_on: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          updated_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1243545465'], jsonSchemaDeprecated: false }),
          ),
          created_at: Schema.optionalKey(
            Schema.Struct({
              after: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              before: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              on: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d{10}$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              between: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[\d{10},\d{10}\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['1435054328'], jsonSchemaDeprecated: false }),
          ),
          resent_status: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['fully_resent', 'partially_resent']).annotate({
                  description:
                    '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.Literals(['fully_resent', 'partially_resent']).annotate({
                  description:
                    '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['fully_resent', 'partially_resent']).annotate({
                  description:
                    '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                  jsonSchemaExamples: [null],
                }),
              ),
              not_in: Schema.optionalKey(
                Schema.Literals(['fully_resent', 'partially_resent']).annotate({
                  description:
                    '* `fully_resent` - Order is Fully resent\n* `partially_resent` - Order is Partially resent',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['fully_resent'], jsonSchemaDeprecated: false }),
          ),
          is_resent: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['true', 'false']).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['false'], jsonSchemaDeprecated: false }),
          ),
          original_order_id: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              starts_with: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
            }).annotate({ jsonSchemaExamples: ['1xRt6ifdr'], jsonSchemaDeprecated: false }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literals(['created_at', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              desc: Schema.optionalKey(
                Schema.Literals(['created_at', 'updated_at']).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders',
    describeRoute({
      tags: ['orders'],
      summary: 'Create an order',
      description:
        '#### Deprecated\n\nChargebee no longer supports this endpoint, see [here](https://www.chargebee.com/docs/1.0/manual_orders_deprecate.html)\nfor more information. Contact [Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support)\nfor additional assistance or if you have concerns about this update.\n',
      operationId: 'create_an_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ).annotate({
              description:
                'Uniquely identifies the order. If not given, this will be auto-generated.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The invoice number which acts as an identifier for invoice and is generated sequentially.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          status: Schema.optionalKey(
            Schema.Literals(['new', 'processing', 'complete', 'cancelled', 'voided']).annotate({
              description:
                "The order status.\n\n* cancelled - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* new - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* voided - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* complete - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* processing - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          reference_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Reference id can be used to map the orders in the shipping/order management application to the orders in ChargeBee. The reference_id generally is same as the order id in the third party application.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          fulfillment_status: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The fulfillment status of an order as reflected in the shipping/order management application. Typical statuses include Shipped,Awaiting Shipment,Not fulfilled etc;.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 600, {
                expected: 'a string of at most 600 characters',
              }),
            ).annotate({
              description: 'The custom note for the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          tracking_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The tracking id of the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          tracking_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The tracking url of the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Unique id to identify a group of orders.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/import_order',
    describeRoute({
      tags: ['orders'],
      summary: 'Import an order',
      description:
        'Import an order for an invoice with one or more line items. The import order bulk operation is to be applied on an imported invoice.\n',
      operationId: 'import_an_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ).annotate({
              description:
                "Uniquely identifies the order. It is the api identifier for the order.\n\n\\*Order id will always be assigned incrementally from the last generated Order ID.\n\nIf Orders imported has an Order ID which is a string, Chargebee will just validate if the Order ID is unique\n\nRecommendation: For orders being imported, set the same prefix and the serial number that is used for the Document number, which will make this into a string. This will ensure that imported orders don't conflict with orders created by Chargebee. Chargebee will ensure there aren't orders with duplicate Order IDs.\\*\n.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          document_number: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                "The order's serial number.\n\n*Document number passed cannot be greater than the series mentioned in the configuration. For instance, if you have set Document number series in Order Configurations with a Prefix as 'ORDER' and Starting number as '1000', orders up to the sequence number 'ORDER999' can be imported into Chargebee*\n\n*Recommendation: Set a different prefix at the Order Configuration, than the ones that are imported. If your Order Configuration has a Prefix of 'NEW', with Starting number as '1', i.e. 'NEW1', then, set Prefix for imported orders to be as 'OLD', with Starting number as '1', i.e, 'OLD1'*\n.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'The invoice number which acts as an identifier for invoice and is generated sequentially.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          status: Schema.Literals([
            'cancelled',
            'queued',
            'awaiting_shipment',
            'on_hold',
            'delivered',
            'shipped',
            'partially_delivered',
            'returned',
          ]).annotate({
            description:
              "The status of this order.\n\n* shipped - The order has moved from order management system to a shipping system.\n* queued - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* on_hold - The order is paused from being processed.\n* returned - The order has been returned after delivery.\n* delivered - The order has been delivered to the customer.\n* awaiting_shipment - The order has been picked up by an integration system, and synced to a shipping management platform\n* cancelled - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* partially_delivered - The order has been partially delivered to the customer.\n",
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          subscription_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The subscription for which the order is created.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          customer_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The customer for which the order is created.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          created_at: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'The time at which the order was created.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          order_date: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description: 'The date on which the order will start getting processed.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          shipping_date: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({
              description:
                'This is the date on which the order has to be shipped to the customer.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          reference_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                "Reference id can be used to map the orders in the shipping/order management application to the orders in ChargeBee. The reference_id generally is the same as the order id in the third party application.\n\n*Recommendation:\nIf this order is in any of these statuses, awaiting_shipment, on_hold, delivered, shipped, partially_delivered, returned, and has already been processed, through a 3rd party system, and you have a reference id of the entity in the 3rd party tool, pass in the entity id to this field. If not, set the same prefix and the serial number that is used for the Document number, which will make this into a string.*\n\n*If this order hasn't been processed and is in 'queued' status, do not pass any value to this field. Chargebee, when it syncs your Orders through the fulfilment integrations such as Shipstation or Shopify, would auto assign the reference id from the connected system.*\n.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          fulfillment_status: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                "The fulfillment status of an order as reflected in the shipping/order management application. Typical statuses include Shipped,Awaiting Shipment,Not fulfilled etc;.\n\n\\*If this order is in any of these statuses, awaiting_shipment, on_hold, delivered, shipped, partially_delivered, returned, and has already been processed, through a 3rd party system, and you have a corresponding status from the 3rd party tool, pass in the status to this field.\n\nIf this order hasn't been processed and is in 'queued' status, do not pass any value to this field. Chargebee, when it syncs your Orders through the fulfilment integrations such as Shipstation or Shopify, would auto assign the fulfilment status from the connected system.\\*\n.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 600, {
                expected: 'a string of at most 600 characters',
              }),
            ).annotate({
              description: 'The custom note for the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          tracking_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The tracking id of the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          tracking_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The tracking url of the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Unique id to identify a group of orders.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipment_carrier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Shipment carrier.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipping_cut_off_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time after which an order becomes unservicable.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          delivered_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was delivered.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          shipped_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was shipped.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          cancelled_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was cancelled.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          cancellation_reason: Schema.optionalKey(
            Schema.Literals([
              'shipping_cut_off_passed',
              'product_unsatisfactory',
              'third_party_cancellation',
              'product_not_required',
              'delivery_date_missed',
              'alternative_found',
              'invoice_written_off',
              'invoice_voided',
              'fraudulent_transaction',
              'payment_declined',
              'subscription_cancelled',
              'product_not_available',
              'others',
              'order_resent',
            ]).annotate({
              description:
                "Cancellation reason.\n\n* shipping_cut_off_passed - The invoice has been paid late and Chargebee cancel's the first order for the invoice.\n* invoice_voided - The invoice for which the order was createed has been voided.\n* alternative_found - Alternative found.\n* others - Other reason\n* order_resent - Order resent\n* product_unsatisfactory - Product unsatisfactory.\n* delivery_date_missed - Delivery date missed.\n* subscription_cancelled - The subsctiption for which the order was created has been cancelled.\n* fraudulent_transaction - Fraudulent transaction.\n* invoice_written_off - The invoice has been completely written off. Orders are generated by Chargebee in cancelled state.\n* product_not_required - Product not required.\n* payment_declined - Payment declined.\n* product_not_available - Product not available.\n* third_party_cancellation - Third party cancellation.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          refundable_credits_issued: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({
              description:
                'If there are any credits that were issued at the order level, you can make use of the field, refundable_credits_issued. This will lead to Chargebee creating a Refundable Credit note against the order. When the next invoice is raised against the customer, this credit note will be utilised.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipping_address: Schema.Struct({
            first_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The first name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The last name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description: 'The email address.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ).annotate({
                description: 'The company name.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            phone: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The phone number.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for shipping_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          billing_address: Schema.Struct({
            first_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The first name of the billing contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The last name of the billing contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description: 'The email address.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ).annotate({
                description: 'The company name.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            phone: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The phone number.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* valid - Address was validated successfully.\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for billing_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id/assign_order_number',
    describeRoute({
      tags: ['orders'],
      summary: 'Assign order number',
      description:
        'Assigns order number to the order based on the settings, if not already assigned\n',
      operationId: 'assign_order_number',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id/resend',
    describeRoute({
      tags: ['orders'],
      summary: 'Resend an order',
      description:
        'Resend an existing order. This will help in resending an existing order in full or partial. Upto 5 resend operations are allowed per . When resent fully, the original order is canceled.\n',
      operationId: 'resend_an_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipping_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The date on which the order should be shipped to the customer.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          resend_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'Reason code for resending the order. Must be one from a list of reason codes set in the Chargebee app in **Settings \\> Configure Chargebee \\> Reason Codes \\> Orders \\> Order Resend**.\nMust be passed if set as mandatory in the app. The codes are case-sensitive.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          order_line_items: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 40, {
                          expected: 'a string of at most 40 characters',
                        }),
                      ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The identifier for the order line item.\n',
                  jsonSchemaExamples: [null],
                }),
              ),
              fulfillment_quantity: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
                        .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                    ),
                  ),
                ).annotate({
                  description: 'The quantity that is going to get fulfilled for this order\n',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({
              description: 'Parameters for order_line_items\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id/reopen',
    describeRoute({
      tags: ['orders'],
      summary: 'Reopen a cancelled order',
      description: 'This API is used to re-open a cancelled order\n',
      operationId: 'reopen_a_cancelled_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          void_cancellation_credit_notes: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({
                description:
                  'Flag to void credit notes created for cancellation if they are unused.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id/cancel',
    describeRoute({
      tags: ['orders'],
      summary: 'Cancel an order',
      description: 'Cancel order and create a refundable credit note for the order\n',
      operationId: 'cancel_an_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancellation_reason: Schema.Literals([
            'shipping_cut_off_passed',
            'product_unsatisfactory',
            'third_party_cancellation',
            'product_not_required',
            'delivery_date_missed',
            'alternative_found',
            'invoice_written_off',
            'invoice_voided',
            'fraudulent_transaction',
            'payment_declined',
            'subscription_cancelled',
            'product_not_available',
            'others',
            'order_resent',
          ]).annotate({
            description:
              "Cancellation reason.\n\n* shipping_cut_off_passed - The invoice has been paid late and Chargebee cancel's the first order for the invoice.\n* alternative_found - Alternative found.\n* others - Other reason\n* product_unsatisfactory - Product unsatisfactory.\n* product_not_required - Product not required.\n* delivery_date_missed - Delivery date missed.\n* invoice_voided - The invoice for which the order was createed has been voided.\n* payment_declined - Payment declined.\n* product_not_available - Product not available.\n* subscription_cancelled - The subsctiption for which the order was created has been cancelled.\n* third_party_cancellation - Third party cancellation.\n* fraudulent_transaction - Fraudulent transaction.\n* order_resent - Order resent\n* invoice_written_off - The invoice has been completely written off. Orders are generated by Chargebee in cancelled state.\n",
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          customer_notes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description:
                'The Customer Notes to be filled in the Credit Notes created to capture this refund detail.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description: 'Comment, if any, on the refund.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          cancelled_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was cancelled.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          credit_note: Schema.Struct({
            total: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
              .annotate({
                description: 'Credit Note amount in cents.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for credit_note\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:order-id',
    describeRoute({
      tags: ['orders'],
      summary: 'Retrieve an order',
      description: 'Retrieves an order corresponding to the order id passed.\n',
      operationId: 'retrieve_an_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id',
    describeRoute({
      tags: ['orders'],
      summary: 'Update an order',
      description:
        'Updates an order. If the status of an order is changed while updating the order, the status_update_at attribute is set with the current time.\n',
      operationId: 'update_an_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reference_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Reference id is the unique identifier of the order in the shipping/order management application.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          batch_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'Unique id to identify a group of orders.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 600, {
                expected: 'a string of at most 600 characters',
              }),
            ).annotate({
              description: 'The custom note for the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipping_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The date on which the order should be shipped to the customer.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          order_date: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The order date.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          cancelled_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was cancelled.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          cancellation_reason: Schema.optionalKey(
            Schema.Literals([
              'shipping_cut_off_passed',
              'product_unsatisfactory',
              'third_party_cancellation',
              'product_not_required',
              'delivery_date_missed',
              'alternative_found',
              'invoice_written_off',
              'invoice_voided',
              'fraudulent_transaction',
              'payment_declined',
              'subscription_cancelled',
              'product_not_available',
              'others',
              'order_resent',
            ]).annotate({
              description:
                "Cancellation reason.\n\n* shipping_cut_off_passed - The invoice has been paid late and Chargebee cancel's the first order for the invoice.\n* invoice_voided - The invoice for which the order was createed has been voided.\n* alternative_found - Alternative found.\n* others - Other reason\n* order_resent - Order resent\n* product_unsatisfactory - Product unsatisfactory.\n* delivery_date_missed - Delivery date missed.\n* subscription_cancelled - The subsctiption for which the order was created has been cancelled.\n* fraudulent_transaction - Fraudulent transaction.\n* invoice_written_off - The invoice has been completely written off. Orders are generated by Chargebee in cancelled state.\n* product_not_required - Product not required.\n* payment_declined - Payment declined.\n* product_not_available - Product not available.\n* third_party_cancellation - Third party cancellation.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipped_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was shipped.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          delivered_at: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({
                description: 'The time at which the order was delivered.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          ),
          tracking_url: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'The tracking url of the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          tracking_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The tracking id of the order.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          shipment_carrier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'The carrier used to ship the goods to the customer. Ex:- FedEx.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          fulfillment_status: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The fulfillment status of an order as reflected in the shipping/order management application. Typical statuses include Shipped,Awaiting Shipment,Not fulfilled etc;.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          status: Schema.Literals([
            'new',
            'processing',
            'complete',
            'cancelled',
            'voided',
            'queued',
            'awaiting_shipment',
            'on_hold',
            'delivered',
            'shipped',
            'partially_delivered',
            'returned',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('new')))
            .annotate({
              description:
                "The order status.\n\n* voided - Order has been voided. Applicable only if you are using Chargebee's legacy order management system\n* complete - Order has been processed successfully. Applicable only if you are using Chargebee's legacy order management system\n* shipped - The order has moved from order management system to a shipping system.\n* processing - Order is being processed. Applicable only if you are using Chargebee's legacy order management system\n* queued - Order is yet to be processed by any system, these are scheduled orders created by Chargebee\n* on_hold - The order is paused from being processed.\n* new - Order has been created. Applicable only if you are using Chargebee's legacy order management system.\n* returned - The order has been returned after delivery.\n* delivered - The order has been delivered to the customer.\n* awaiting_shipment - The order has been picked up by an integration system, and synced to a shipping management platform\n* cancelled - Order has been cancelled. Applicable only if you are using Chargebee's legacy order management system\n* partially_delivered - The order has been partially delivered to the customer.\n",
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          shipping_address: Schema.Struct({
            first_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The first name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'The last name of the contact.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.makeFilter((input) => [...input].length <= 70, {
                  expected: 'a string of at most 70 characters',
                }),
              ).annotate({
                description: 'The email address.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            company: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ).annotate({
                description: 'The company name.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            phone: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The phone number.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line1: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 1\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line2: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 2\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            line3: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 150, {
                  expected: 'a string of at most 150 characters',
                }),
              ).annotate({
                description: 'Address line 3\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            city: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description: 'The name of the city.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state_code: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The [ISO 3166-2 state/province code](https://www.iso.org/obp/ui/#search/code)\nwithout the country prefix. Currently supported for USA, Canada, India and UAE. For instance, for Arizona (USA), set `state_code`\nas `AZ`\n(not `US-AZ`\n). For Tamil Nadu (India), set as `TN`\n(not `IN-TN`\n). For British Columbia (Canada), set as `BC`\n(not `CA-BC`\n). For Dubai (UAE), set as `DU`\n(not `AE-DU`\n).\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            state: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The state/province name. Is set by Chargebee automatically for US, Canada, India and UAE, if `state_code`\nis provided.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            zip: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({
                description:
                  'Zip or postal code. The number of characters is validated according to the rules [specified here](https://chromium-i18n.appspot.com/ssl-address)\n.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            country: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'The billing address country of the customer. Must be one of [ISO 3166 alpha-2 country code](https://www.iso.org/iso-3166-country-codes.html)\n.\n\n**Note**:\nIf you enter an invalid country code, the system will return an error.  \n**Brexit**\n\nIf you have enabled [EU VAT](https://www.chargebee.com/docs/eu-vat.html) in 2021 or later, or have [manually enable](https://www.chargebee.com/docs/brexit.html#what-needs-to-be-done-in-chargebee) the Brexit configuration, then `XI` (the code for **United Kingdom - Northern Ireland**) is available as an option.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
            ),
            validation_status: Schema.Literals([
              'not_validated',
              'valid',
              'partially_valid',
              'invalid',
            ])
              .pipe(Schema.withDecodingDefaultType(Effect.succeed('not_validated')))
              .annotate({
                description:
                  'The address verification status.\n\n* partially_valid - The address is valid for taxability but has not been validated for shipping.\n* invalid - Address is invalid.\n* not_validated - Address is not yet validated.\n* valid - Address was validated successfully.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for shipping_address\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          order_line_items: Schema.Struct({
            id: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 40, {
                        expected: 'a string of at most 40 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The identifier for the order line item.\n',
                jsonSchemaExamples: [null],
              }),
            ),
            status: Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'queued',
                    'awaiting_shipment',
                    'on_hold',
                    'delivered',
                    'shipped',
                    'partially_delivered',
                    'returned',
                    'cancelled',
                  ])
                    .pipe(Schema.withDecodingDefaultType(Effect.succeed('queued')))
                    .annotate({
                      description:
                        'The order line item\'s delivery status\n\n* shipped - The order line item has been shipped.\n* returned - The order has been returned after delivery.\n* queued - Not processed for shipping yet.\n* awaiting_shipment - Moved to shipping platform.\n* on_hold - The delivery has been moved to "On hold" status.\n* partially_delivered - The order has been partially delivered to the customer.\n* cancelled - The order has been returned after delivery.\n* delivered - The order line item has been delivered.\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [null] }),
            sku: Schema.optionalKey(
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 250, {
                        expected: 'a string of at most 250 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description: 'The SKU code for the order line item product\n',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({
            description: 'Parameters for order_line_items\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id/delete',
    describeRoute({
      tags: ['orders'],
      summary: 'Delete an imported order',
      description:
        'Deletes only [Imported Order](/docs/api/orders/import-an-order)\n.Delete does not happen if the order was refunded. It goes through if order refund was initiated and is in "refund_due" state.\n',
      operationId: 'delete_an_imported_order',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/:order-id/create_refundable_credit_note',
    describeRoute({
      tags: ['orders'],
      summary: 'Create a refundable credit note',
      description: 'This API is used to create a refundable credit note for the order\n',
      operationId: 'create_a_refundable_credit_note',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    order: OrderSchema.annotate({
                      description: 'Resource object representing order\n',
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_400Schema)) },
          },
        },
        '401': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_401Schema)) },
          },
        },
        '403': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_403Schema)) },
          },
        },
        '404': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_404Schema)) },
          },
        },
        '405': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_405Schema)) },
          },
        },
        '409': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_409Schema)) },
          },
        },
        '422': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_422Schema)) },
          },
        },
        '429': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_429Schema)) },
          },
        },
        '500': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_500Schema)) },
          },
        },
        '503': {
          description: 'on error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(_503Schema)) },
          },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'order-id': Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'chargebee-request-origin-device': Schema.optionalKey(
            Schema.String.annotate({
              description: 'The device from which the customer has made the request',
              jsonSchemaExamples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              jsonSchemaExamples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
              ),
            ).annotate({
              description: 'The IP address of the customer where the request originated',
              jsonSchemaExamples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Schema.optionalKey(
            Schema.Literal('all-disabled').annotate({ description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_notes: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description:
                'The Customer Notes to be filled in the Credit Notes created to capture this refund detail.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 300, {
                expected: 'a string of at most 300 characters',
              }),
            ).annotate({
              description: 'Comment, if any, on the refund.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          credit_note: Schema.Struct({
            reason_code: Schema.Literals([
              'write_off',
              'subscription_change',
              'subscription_cancellation',
              'subscription_pause',
              'chargeback',
              'product_unsatisfactory',
              'service_unsatisfactory',
              'order_change',
              'order_cancellation',
              'waiver',
              'other',
              'fraudulent',
            ]).annotate({
              description:
                'The reason for issuing this Credit Note. The following reason codes are supported now\\[Deprecated; use the [create_reason_code](/docs/api/credit_notes/credit_note-object#create_reason_code)\nparameter instead\\]\n\n* product_unsatisfactory - Product Unsatisfactory\n* chargeback - Can be set when you are recording your customer Chargebacks\n* service_unsatisfactory - Service Unsatisfactory\n* write_off -\n  This reason will be set automatically for the Credit Notes created during invoice [Write Off](https://www.chargebee.com/docs/invoice-operations.html#write-off)\n  operation.\n* subscription_change -\n  This reason will be set automatically for Credit Notes created during Change Subscription operation when [proration](https://www.chargebee.com/docs/proration.html)\n  is enabled\n* fraudulent - FRAUDULENT\n* other - Can be set when none of the above reason codes are applicable\n* subscription_pause - This reason will be automatically set to credit notes created during pause/resume subscription operation.\n* waiver - Waiver\n* order_cancellation - Order Cancellation\n* order_change - Order Change\n* subscription_cancellation - This reason will be set automatically for Credit Notes created during cancel subscription operation\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
            total: Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
              .pipe(Schema.withDecodingDefaultType(Effect.succeed(0n)))
              .annotate({
                description: 'Credit Note amount in cents.\n',
                jsonSchemaExamples: [null],
                jsonSchemaDeprecated: false,
              }),
          }).annotate({
            description: 'Parameters for credit_note\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
