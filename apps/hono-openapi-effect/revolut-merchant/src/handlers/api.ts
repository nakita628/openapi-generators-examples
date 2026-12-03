import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  MerchantOrderExternalReferenceSchema,
  OrderStateSchema,
  OrdersV2Schema,
  ErrorV2Schema,
  OrderCreationV4Schema,
  OrderV4Schema,
  OrderUpdateV4Schema,
  IncrementalAuthorisationRequestSchema,
  OrderCaptureV2Schema,
  OrderRefundV2Schema,
  PaymentRetrievalSchema,
  SavedPaymentMethodSchema,
  CustomersSchema,
  CustomerCreationV2Schema,
  CustomerCreatedSchema,
  PaymentMethodV4Schema,
  CustomerV3Schema,
  CustomerUpdateV2Schema,
  CustomerPaymentMethodsV2Schema,
  PaymentMethodUpdateSchema,
  DisputeSchema,
  DisputesSchema,
  DisputeEvidenceCreationSchema,
  DisputeEvidenceSchema,
  DisputeChallengeSchema,
  PaymentRetrievalV2Schema,
  SubscriptionPlanSchema,
  SubscriptionPlansSchema,
  SubscriptionPlanCreationSchema,
  SubscriptionSchema,
  SubscriptionsSchema,
  SubscriptionCreationSchema,
  SubscriptionUpdateSchema,
  SubscriptionChangePlanSchema,
  SubscriptionUpdateRenewalDateSchema,
  SubscriptionCycleSchema,
  SubscriptionCyclesSchema,
  SubscriptionUsageSchema,
  SubscriptionUsagesSchema,
  SubscriptionUsageCreationSchema,
  SubscriptionUsageUpdateSchema,
  PayoutStateSchema,
  PayoutSchema,
  ReportRunSettlementReportSchema,
  ReportRunCustomReportSchema,
  ReportRunPaymentsReportSchema,
  ReportRunPayoutReportSchema,
  ReportRunIcppReportSchema,
  ReportRunSchema,
  ReportRunCsvSettlementSchema,
  ReportRunCsvCustomSchema,
  ReportRunCsvPaymentsSchema,
  ReportRunCsvPayoutSchema,
  ReportRunCsvIcppSchema,
  WebhookV2Schema,
  WebhooksSchema,
  WebhookCreationSchema,
  WebhookUpdateSchema,
  SynchronousWebhookSchema,
  SynchronousWebhookCreationSchema,
  LocationSchema,
  LocationCreationSchema,
  LocationUpdateSchema,
  TerminalOperationModeSchema,
  TerminalsResponseSchema,
  PaymentIntentCreationSchema,
  PaymentIntentIdSchema,
  PaymentIntentSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/orders',
    describeRoute({
      summary: 'Retrieve an order list',
      operationId: 'retrieveOrderList',
      description:
        'Get a paginated list of your orders, returned as a wrapped `orders` array.\n\nThe response contains simplified `Order` objects. To get the full details of a specific order, use the [Retrieve an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) endpoint.  ',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrdersV2Schema)),
              examples: { list_of_orders: { $ref: '#/components/examples/Res-Orders-List-v2' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      tags: ['Orders'],
      security: [{ 'Bearer-Auth': [] }],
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          customer_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          merchant_order_data_reference: Schema.optionalKey(MerchantOrderExternalReferenceSchema),
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(OrderStateSchema)),
            ),
          ),
          location_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A UUID string, typically used to identify resources.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders',
    describeRoute({
      summary: 'Create an order',
      operationId: 'createOrder',
      description:
        'Create an `Order` object.\n\nCreating orders is one of the basic operations of the Merchant API. Most of the other operations are related to creating orders. Furthermore, the payment methods merchants can use to take payments for their orders are also built on order creation.\n\nTo learn more about how you can accept payments, see:\n  - [Revolut Pay](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-pay/introduction)\n  - [Card payments](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/card-payments/introduction)\n  - [Apple Pay and Google Pay](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/apple-pay-google-pay/introduction)\n  - [Pay by Bank](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/pay-by-bank/introduction)\n  - [Revolut Checkout](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-checkout/introduction)\n  - [Hosted Checkout Page](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/hosted-checkout-page/introduction)\n\n\n### Pre-authorisation and incremental authorisation\n\nOrders can be created with `authorisation_type: pre_authorisation` to enable incremental authorisation. This allows you to increase the authorised amount after the initial authorisation.\n\n**Requirements:**\n- `capture_mode` must be set to `manual`\n- `authorisation_type` must be set to `pre_authorisation`\n- Only supported for card payments currently\n\n**Example use cases:**\n- Hotels: authorise deposit, then increment for room service and minibar\n- Car rentals: authorise deposit, then increment for damages or fuel\n\n:::info\nFor more information, see:\n- [Pre-authorisation guide](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/pre-authorisation)\n- [Incremental authorisation guide](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/incremental-authorisation)\n- [Increment authorisation endpoint](https://developer.revolut.com/docs/api/merchant/2024-09-01#increment-authorisation)\n:::\n\n<details>\n<summary>Industry-specific requirements</summary>\n\nIf you operate in any of the industries listed below, sharing industry-specific data is mandatory. Not providing the necessary information will result in further scrutiny from Revolut and/or the imposition of risk mitigation actions.\n\n| Industry | Related fields |\n| ------- | --------------- |\n| Retail merchants | `line_items`, `shipping` |\n| Airlines | `industry_data` with `type: airline` |\n| Car rentals | `industry_data` with `type: car_rental` |\n| Hotels & accommodation | `industry_data` with `type: lodging` |\n| Travel agencies (OTAs) | `industry_data` with `type: airline` or `industry_data` with `type: lodging` |\n| Crypto merchants | `industry_data` with `type: crypto`; `customer.full_name`, `customer.date_of_birth` |\n| Financial institutions | `customer.full_name`, `customer.date_of_birth` |\n| Stored value / Wallets | `customer.full_name`, `customer.date_of_birth` |\n| Event ticket sellers | `industry_data` with `type: event` |\n| Marketplace merchants | `industry_data` with `type: marketplace` |\n\n</details>',
      responses: {
        '201': {
          description: 'Order created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                example_order_min_params: { $ref: '#/components/examples/Res-Order-Min' },
                example_order_additional: { $ref: '#/components/examples/Res-Order-Additional-v2' },
                example_order_pre_auth: { $ref: '#/components/examples/Res-Order-Pre-Auth' },
                example_order_line_items: { $ref: '#/components/examples/Res-Order-Line-Items' },
                example_order_shipping: { $ref: '#/components/examples/Res-Order-Shipping' },
                example_order_airline: { $ref: '#/components/examples/Res-Order-Airline' },
                example_order_car_rental: { $ref: '#/components/examples/Res-Order-Car-Rental' },
                example_order_crypto: { $ref: '#/components/examples/Res-Order-Crypto' },
                example_order_marketplace: { $ref: '#/components/examples/Res-Order-Marketplace' },
                example_order_event: { $ref: '#/components/examples/Res-Order-Event' },
                example_order_lodging: { $ref: '#/components/examples/Res-Order-Lodging' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1721049596461,
              },
            },
          },
          headers: {},
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      tags: ['Orders'],
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderCreationV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id',
    describeRoute({
      summary: 'Retrieve an order',
      operationId: 'retrieveOrder',
      description:
        'Retrieve the details of an order that has been created. Provide the unique\norder ID, and the corresponding order information is returned.',
      responses: {
        '200': {
          description: 'Order retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                example_order_min_params: { $ref: '#/components/examples/Res-Order-Min' },
                example_order_additional: { $ref: '#/components/examples/Res-Order-Additional-v2' },
                example_order_pre_auth: { $ref: '#/components/examples/Res-Order-Pre-Auth' },
                example_order_line_items: { $ref: '#/components/examples/Res-Order-Line-Items' },
                example_order_subscription: {
                  $ref: '#/components/examples/Res-Order-Subscription',
                },
                example_order_shipping: { $ref: '#/components/examples/Res-Order-Shipping' },
                example_order_airline: { $ref: '#/components/examples/Res-Order-Airline' },
                example_order_car_rental: { $ref: '#/components/examples/Res-Order-Car-Rental' },
                example_order_crypto: { $ref: '#/components/examples/Res-Order-Crypto' },
                example_order_marketplace: { $ref: '#/components/examples/Res-Order-Marketplace' },
                example_order_event: { $ref: '#/components/examples/Res-Order-Event' },
                example_order_lodging: { $ref: '#/components/examples/Res-Order-Lodging' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'Order with id abfa5bbd-a20c-4a0e-be66-30e733454518 was not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      tags: ['Orders'],
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/orders/:order_id',
    describeRoute({
      summary: 'Update an order',
      operationId: 'updateOrder',
      description:
        'Update the details of an order.\n\nYou can update an order and specific parameters based on the value of the `state` parameter:\n  \n| State parameter value | Modifiable parameters |\n| --------------------- | --------------------- |\n| `pending` | You can modify all listed parameters. |\n| `authorised` | You can modify the following parameters: <br /><br /> <ul><li>`merchant_order_data.reference`</li><li>`description`</li><li>`metadata`</li><li>`shipping`</li><li>`industry_data`</li><li>`cancel_authorised_after`</li></ul> |\n| `completed` | You can modify the following parameters: <br /><br /> <ul><li>`merchant_order_data.reference`</li><li>`description`</li><li>`metadata`</li><li>`shipping`</li><li>`industry_data`</li></ul> |\n| `processing` | You cannot modify parameters. |\n\n:::info\nFor more information about the order lifecycle, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle).\n:::',
      responses: {
        '200': {
          description: 'Order updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                example_order_updated: { $ref: '#/components/examples/Res-Order-Update' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1721049596461,
              },
            },
          },
          headers: {},
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'Order with id abfa5bbd-a20c-4a0e-be66-30e733454518 was not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'order_invalid_state',
                message:
                  'Operation cannot be performed because order is in completed state and expected is [pending]',
                timestamp: 1721049952145,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      tags: ['Orders'],
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderUpdateV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/increment-authorisation',
    describeRoute({
      summary: 'Increment authorisation',
      operationId: 'incrementOrderAuthorisation',
      description:
        'Increase the authorised amount on a pre-authorised order.\n\nThis operation allows you to increment the authorised amount for orders created with `authorisation_type: pre_authorisation` and `capture_mode: manual`.\n\n:::note\nCurrently, only card payments are supported.\n:::\n\n### Common use-cases\n\n- Hotel additional charges (e.g., minibar, room service)\n- Car rental damage or fuel charges\n- Equipment rental extensions\n\n### How it works\n\n1. Create an order with `capture_mode: manual` and `authorisation_type: pre_authorisation`\n1. Take payment using one of our card payment solutions\n1. When payment/order reaches `authorised` state, you can increment authorised amount\n1. When no more increments are expected, [capture the order](https://developer.revolut.com/docs/api/merchant/2024-09-01#capture-order) to complete the transaction\n\n:::warning\n- Can only increment orders in `authorised` state\n- Must have `authorisation_type: pre_authorisation` and `capture_mode: manual`\n- Sum of all increment amounts cannot exceed 5x the initial amount\n- Maximum 10 increments per order\n- Process increments sequentially to avoid declines\n- Currently only supported for card payments\n:::\n\n:::info\nFor more information, see: [Incremental authorisation guide](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/incremental-authorisation)\n:::',
      responses: {
        '200': {
          description: 'Authorization increment initiated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                increment_in_progress: {
                  $ref: '#/components/examples/Res-Order-Increment-Processing',
                },
                increment_authorised: {
                  $ref: '#/components/examples/Res-Order-Increment-Authorised',
                },
                increment_declined: { $ref: '#/components/examples/Res-Order-Increment-Declined' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                invalid_amount: {
                  $ref: '#/components/examples/Res-Error-Increment-Invalid-Amount',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Order not found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: { code: 'not_found', message: 'Order not found', timestamp: 1768397646286 },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                invalid_state: { $ref: '#/components/examples/Res-Error-Increment-Invalid-State' },
                invalid_auth_type: {
                  $ref: '#/components/examples/Res-Error-Increment-Invalid-Auth-Type',
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      tags: ['Orders'],
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IncrementalAuthorisationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/capture',
    describeRoute({
      summary: 'Capture an order',
      operationId: 'captureOrder',
      description:
        "This endpoint is used to capture the funds of an existing, uncaptured order. When the payment for an order is authorised, you can capture the order to send it to the processing stage.\n\n:::info\nFor more information about the order and payment lifecycle, see: [Order and payment\nlifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle).\n:::\n\n## Capture modes\n\nWhen you [create an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#create-order), you can choose one of the following capture modes:\n\n  | **Capture mode** | **Description** |\n  | ---------------- | --------------- |\n  | `automatic` | The order is captured automatically after payment authorisation. No further actions are needed. |\n  | `manual` | The order is not captured automatically and stays in `authorised` state. You must manually capture the order using the steps outlined below. |\n\n:::warning\nBy default, uncaptured orders with **final authorisation** (`authorisation_type: final`) remain in `authorised` state for **7 days**. If not captured within this period, the funds are returned to the customer's original payment method.\n\nThe capture deadline can be customised:\n- Use `cancel_authorised_after` parameter when creating an order to set a custom expiry period\n- The effective deadline is the earlier of `cancel_authorised_after` and the card/network clearing window\n- `capture_deadline` is set when the order becomes `authorised` and doesn't change afterwards\n- Use **pre-authorisation** (`authorisation_type: pre_authorisation`) for extended clearing windows (up to 30 days) and incremental authorisation support (see tip below)\n:::\n\n:::tip [Extended clearing windows]\nIf your business requires longer authorisation hold periods (up to 30 days depending on card scheme and MCC), use [pre-authorisation](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/pre-authorisation) instead of standard authorisation. Pre-authorisation also supports [incremental authorisation](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/advanced-authorisation/incremental-authorisation) for variable-amount scenarios.\n:::\n\n### Manual capture\n  \nTo capture an order manually, use one of the following methods:\n  \n| **Web UI** | **Merchant API** |\n| ---------- | ------------ |\n| <ol><li>Log in to your [Revolut Business portal](https://business.revolut.com).</li><li>Navigate to the **Merchant** tab on the dashboard, and click the **See all** button in the **Transactions** section.</li><li>Select an uncaptured payment, and click **Capture**.</li></ol> | Use the `/capture` endpoint. |\n\n:::info\nFor more information about manually capturing an order, see: [Authorise an amount to capture\nlater](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/capture-later).\n:::\n\n#### Partial capture\n\nYou have the option to capture only a fraction of the full amount. In such cases, the uncaptured portion of the amount will be voided.\n\n:::warning\nThe following limitations apply to manual captures:\n  - An order can only be captured once\n  - Captured amount can't exceed the authorised amount\n  - On Web UI, only capturing full amount is possible\n  - `0` amount captures are not allowed\n  - For partial captures, you can only resend the request with the initial amount\n:::\n\n#### Updating line items at capture\n\nYou can optionally provide `line_items` when capturing an order. This allows you to adjust the final order details at the time of capture, which is useful for scenarios such as:\n- **Partial captures:** Specify which items are being captured when capturing less than the full amount. Line items help accurately reflect which items were captured versus voided (see [Partial capture](#partial-capture) above).\n- **Final adjustments:** Update order details when the delivered items differ from the initial authorisation (e.g., out-of-stock items, substitutions, quantity changes).\n\n:::warning\nIf you provide `line_items` when capturing, they will **overwrite** the original line items provided during order creation or update. Ensure you include all items you want associated with the captured order.\n:::\n\n:::info\nFor a comprehensive guide including use cases and examples, see: [Authorise a payment to capture later](https://developer.revolut.com/docs/guides/merchant/operations/capture-and-settlement/capture-later#4-capture-the-payment).\n:::\n\n## Idempotency and repeated requests\n\nThe capture operation is idempotent. This means that an order can only be captured once. If you send a capture request more than once:\n\n- The first valid request captures the order and moves it to the processing stage.\n- Any subsequent request with the same capture amount will not recapture funds and behaves like a [Retrieve an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) request, returning the current order state.\n- A subsequent request with a different capture amount returns an error.\n\n:::note\nUtilising the idempotent nature of this endpoint helps maintain data consistency and prevents duplicate processing of the same order.\n:::",
      responses: {
        '200': {
          description: 'Order captured',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                captured_order_minimal: { $ref: '#/components/examples/Res-Order-Capture-Min' },
                captured_order_line_items: {
                  $ref: '#/components/examples/Res-Order-Capture-Line-Items',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'Order with id abfa5bbd-a20c-4a0e-be66-30e733454518 was not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderCaptureV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/cancel',
    describeRoute({
      summary: 'Cancel an order',
      operationId: 'cancelOrder',
      description:
        'Cancel an existing uncaptured order.\n\nYou can only cancel an order that is in one of the following states:\n  \n  | Order state | Description |\n  | ----------- | ----------- |\n  | `pending` | The order does not have any successful payment. |\n  | `authorised` | The `capture_mode` of an order is set to `manual` and the customer has made a successful payment. |\n\n:::info\nFor more information about the order lifecycle, see: [Order and payment lifecycle](https://developer.revolut.com/docs/guides/merchant/reference/order-lifecycle).\n:::',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                example_order_min: { $ref: '#/components/examples/Res-Order-Cancel-Min' },
                example_order_additional: {
                  $ref: '#/components/examples/Res-Order-Cancel-Additional-v2',
                },
                example_order_line_items: {
                  $ref: '#/components/examples/Res-Order-Cancel-Line-Items',
                },
                example_order_shipping: { $ref: '#/components/examples/Res-Order-Cancel-Shipping' },
                example_order_airline: { $ref: '#/components/examples/Res-Order-Cancel-Airline' },
                example_order_crypto: { $ref: '#/components/examples/Res-Order-Cancel-Crypto' },
                example_order_marketplace: {
                  $ref: '#/components/examples/Res-Order-Cancel-Marketplace',
                },
                example_order_event: { $ref: '#/components/examples/Res-Order-Cancel-Event' },
                example_order_lodging: { $ref: '#/components/examples/Res-Order-Cancel-Lodging' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'Order with id abfa5bbd-a20c-4a0e-be66-30e733454518 was not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/refund',
    describeRoute({
      summary: 'Refund an order',
      operationId: 'refundOrder',
      description:
        "Issue a refund for a completed order. This operation allows for either a full or partial refund, which will be processed back to the customer's original payment method.\n\n- The refund operation generates a new order with `type: refund`. This new order represents a full or partial refund of the original amount paid.\n- Multiple partial refunds can be issued for a single order, given the total refunded amount does not exceed the original order amount.\n- Refund orders will contain `related_order_id` which links to the original order that was refunded.\n- Refunds can only be initiated for orders that are in a `completed` state. Orders in any other state are not eligible for refunds to ensure transaction integrity and to prevent errors.\n- Refunds are processed asynchronously: the refund order can take up to 2 days to reach a final state (`completed`, or declined/failed). Monitor the refund order — via webhooks or [Retrieve an order](https://developer.revolut.com/docs/api/merchant#retrieve-order) — for at least that window before finalising the refund on your side.\n\n:::note\nConsider using the `Idempotency-Key` header to make the refund operation idempotent, preventing duplicate refund processing in cases of multiple submissions.\n:::\n\n:::info\nFor more information see our [Refund payments](https://developer.revolut.com/docs/guides/merchant/operations/refunds) guide.\n:::",
      responses: {
        '201': {
          description: 'Refund order successfully created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrderV4Schema)),
              examples: {
                refund_with_minimal_params: { $ref: '#/components/examples/Res-Refund-Min' },
                refund_with_additional_params: {
                  $ref: '#/components/examples/Res-Refund-Additional',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1750265245422,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1750265245422,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'Order with id 6852e963-0009-a5a4-9609-50b3addc5425 was not found',
                timestamp: 1750265369820,
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'conflict',
                message: 'The request conflicts with the current state of the resource',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderRefundV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/orders/:order_id/payments',
    describeRoute({
      summary: 'Retrieve payment list of an order',
      operationId: 'retrievePaymentList',
      description:
        "Retrieve a list of payments for a specific order, based on the order's ID.\n\n:::note\nThis endpoint is part of a new API, pay attention to the different endpoint URL.\n:::\n\nUse this endpoint to retrieve payment details for saved payment methods to make merchant and customer initiated transactions. For more information, see: \n  - [Speed up customer checkout by using saved card details](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/checkout-with-saved-card)\n  - [Manage subscriptions](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/subscription-management)",
      responses: {
        '200': {
          description: 'List of payments',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PaymentRetrievalSchema))),
              examples: {
                payment_list: {
                  summary: 'List of payments (failed card attempt, SEPA Direct Debit retry)',
                  value: [
                    {
                      id: '63dd0e4a-42c4-a1a6-ab2c-6ac9d255ca4b',
                      token: '294358bf-3818-49b2-aacc-7ca971f52695',
                      order_id: '63dd0e3f-7b84-ab5c-927c-1a06f7c9583a',
                      state: 'declined',
                      amount: 100,
                      currency: 'EUR',
                      payment_method: {
                        type: 'card',
                        card_brand: 'visa',
                        funding: 'credit',
                        card_last_four: '1234',
                      },
                    },
                    {
                      id: '649adc44-3e86-a832-879c-2f6d0255dd4c',
                      token: '8061e645-35e0-42bb-8318-603abaeab7b7',
                      order_id: '63dd0e3f-7b84-ab5c-927c-1a06f7c9583a',
                      state: 'declined',
                      amount: 100,
                      currency: 'EUR',
                      decline_reason: 'insufficient_funds',
                      payment_method: { type: 'revolut_pay', subtype: 'revolut_account' },
                    },
                    {
                      id: '663387f1-1c2e-a295-b143-9f1fb1eec175',
                      token: '663387f1-c91e-a464-908a-1cc4548ebc6a',
                      order_id: '63dd0e3f-7b84-ab5c-927c-1a06f7c9583a',
                      state: 'pending',
                      amount: 100,
                      currency: 'EUR',
                      payment_method: {
                        type: 'sepa_direct_debit',
                        debtor_iban_last_four: '1234',
                        debtor_name: 'John Doe',
                        mandate_reference: 'A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4',
                      },
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1720528890647,
              },
            },
          },
        },
        '401': {
          description: 'Unauthenticated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1720528890647,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'Order with id b8883ab5-964a-4329-aa44-4d3c76cf3f54 was not found',
                timestamp: 1720528890647,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Orders', 'Payments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payments',
    describeRoute({
      summary: 'Pay for an order',
      operationId: 'payOrder',
      description:
        "Initiate a payment to pay full amount for an order using a customer's saved payment method.\n\n:::note\nThe `/orders/{order_id}/confirm` endpoint has been deprecated. It will be only supported for already existing implementations.\n:::\n\n:::warning\nThis endpoint is part of a new API, pay attention to the different endpoint URL. \n:::\n\nFor more information about how to save and charge payment methods, see: [Charge a customer's saved payment method](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/charge-saved-payment-method).\n\nThe following table shows who can initiate payments on saved payment methods (`initiator` parameter), depending on if the payment method was saved for the customer or the merchant (`savedPaymentMethodFor` parameter):\n\n  |                           | `savePaymentMethodFor: customer` | `savePaymentMethodFor: merchant` |\n  | ------------------------- | -------------------------------- | -------------------------------- |\n  | **`initiator: customer`** | Allowed                          | Allowed                          |\n  | **`initiator: merchant`** | Not allowed                      | Allowed                          |\n          \nFor more information about customers' payment methods, see the [Retrieve payment method list of a customer](https://developer.revolut.com/docs/api/merchant#retrieve-payment-method-list) operation.",
      responses: {
        '200': {
          description: 'Payment initiated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentRetrievalSchema)),
              examples: {
                successful_payment_card: {
                  summary: 'Payment authorised (card)',
                  value: {
                    id: '63c55e04-4208-a43d-9c96-eaee848ffbaf',
                    order_id: '63c55df6-1461-a886-b90f-f49d3c370253',
                    payment_method: {
                      type: 'card',
                      id: '2b83c23a-650e-40c3-8989-00ee24478738',
                      brand: 'mastercard_credit',
                      last_four: '1234',
                    },
                    state: 'authorisation_passed',
                  },
                },
                successful_payment_revolut_pay_account: {
                  summary: 'Payment authorised (Revolut Pay - Revolut account)',
                  value: {
                    id: '63c55e04-4208-a43d-9c96-eaee848ffbaf',
                    order_id: '63c55df6-1461-a886-b90f-f49d3c370253',
                    payment_method: {
                      type: 'revolut_pay',
                      subtype: 'revolut_account',
                      id: '2b83c23a-650e-40c3-8989-00ee24478738',
                    },
                    state: 'authorisation_passed',
                  },
                },
                successful_payment_revolut_pay_card: {
                  summary: 'Payment authorised (Revolut Pay - card)',
                  value: {
                    id: '63c55e04-4208-a43d-9c96-eaee848ffbaf',
                    order_id: '63c55df6-1461-a886-b90f-f49d3c370253',
                    payment_method: {
                      type: 'revolut_pay',
                      subtype: 'card',
                      id: '2b83c23a-650e-40c3-8989-00ee24478738',
                      brand: 'visa',
                      last_four: '1234',
                    },
                    state: 'authorisation_passed',
                  },
                },
                three_ds: {
                  summary: 'Saved card payment (3DS challenge)',
                  value: {
                    id: '5e96b328-4054-41ed-b089-595ccc4d0870',
                    order_id: 'a16718e0-077a-4942-89bc-23ac17a2e14c',
                    payment_method: {
                      type: 'card',
                      id: '2b83c23a-650e-40c3-8989-00ee24478738',
                      brand: 'mastercard_credit',
                      last_four: '1234',
                    },
                    state: 'authentication_challenge',
                    authentication_challenge: { type: 'three_ds', acs_url: 'https://example.com' },
                  },
                },
                three_ds_fingerprint: {
                  summary: 'Saved card payment (3DS fingerprint challenge)',
                  value: {
                    id: '5e96b328-4054-41ed-b089-595ccc4d0870',
                    order_id: 'a16718e0-077a-4942-89bc-23ac17a2e14c',
                    payment_method: {
                      type: 'card',
                      id: '2b83c23a-650e-40c3-8989-00ee24478738',
                      brand: 'mastercard_credit',
                      last_four: '1234',
                    },
                    state: 'authentication_challenge',
                    authentication_challenge: {
                      type: 'three_ds_fingerprint',
                      fingerprint_url: 'https://example.com',
                      fingerprint_data: 'string',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The date and time the error happened.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'example-1': {
                  value: {
                    errorId: '94b27660-fdda-49ec-8b85-cd46a068ade0',
                    timestamp: 1601296792533,
                  },
                },
              },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The date and time the error happened.',
                      }),
                    ),
                    code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
              examples: {
                'example-1': {
                  value: {
                    errorId: '94b27660-fdda-49ec-8b85-cd46a068ade0',
                    timestamp: 1601296792533,
                    code: 1024,
                  },
                },
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Orders', 'Payments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SavedPaymentMethodSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers',
    describeRoute({
      summary: 'Retrieve a customer list',
      operationId: 'retrieveCustomerList',
      description:
        'Get a paginated list of your customer profiles.\n\n| Filtering | Pagination |\n| --------- | ---------- |\n| Filter the customers that you want to retrieve, for example, only retrieve customers created within a specific date range. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li></ul> | View customers without loading all of them at once, for example, return a specified number of customers per page. <br/><br/>Parameters used for pagination:<br/><ul><li>`limit`</li><li>`page_token`</li></ul> |\n\nTo paginate through all results:\n\n1. Make an initial request with the desired `limit` and any filter parameters.\n1. If more results are available, the response includes a `next_page_token`.\n1. Pass `next_page_token` as `page_token` in your next request, keeping all other parameters unchanged.\n1. Repeat until `next_page_token` is no longer present in the response.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomersSchema)),
              examples: { list_of_customers: { $ref: '#/components/examples/Res-Customers-List' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/customers',
    describeRoute({
      summary: 'Create a customer',
      operationId: 'createCustomer',
      description:
        "Create a `customer` object.\n\n:::note [No automatic deduplication]\nThe API does not prevent creating multiple customers with the same email address or phone number.\n\nThis can be intentional, for example, to maintain separate customer records per storefront or brand under the same account.\n\nTo avoid unintentional duplicates, search for existing customers by email or phone using the [List customers](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-customer-list) endpoint before creating a new one.\n:::\n\n### Save payment methods\n\nIf you wish to save a customer's payment details using any of the available payment methods on the Revolut Checkout Widget ([Revolut Pay](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/revolut-pay/introduction), [Card payments](https://developer.revolut.com/docs/guides/merchant/accept-payments/online-payments/card-payments/introduction)), you need to meet one of the following requirements:\n\n  - [ ] Have a customer object with `email` and assign it to the order by providing `customer.id`\n  - [ ] Create a new customer with, at least, `customer.email` during [order creation](https://developer.revolut.com/docs/api/merchant/2024-09-01#create-order)\n\nFor more information, see: [Charge a customer's saved payment method](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/charge-saved-payment-method).\n\n<details>\n<summary>AFT processing requirements</summary>\n\nFor merchants in the following industries, `full_name` and `date_of_birth` are required for Account Funding Transaction (AFT) processing:\n\n| Industry | Required fields |\n| -------- | --------------- |\n| Crypto | `full_name`, `date_of_birth` |\n| Financial Institutions | `full_name`, `date_of_birth` |\n| Stored Value / Wallets | `full_name`, `date_of_birth` |\n\n</details>",
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerCreatedSchema)),
              examples: {
                created_customer: { $ref: '#/components/examples/Res-Customer-Created' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomerCreationV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id',
    describeRoute({
      summary: 'Retrieve a customer',
      operationId: 'retrieveCustomer',
      description:
        'Get the information about a specific customer, including their saved payment methods.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerV3Schema)),
              examples: { retrieved_customer: { $ref: '#/components/examples/Res-Customer-v3' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id',
    describeRoute({
      summary: 'Delete a customer',
      operationId: 'deleteCustomer',
      description: 'Delete the profile of a specific customer.',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Invalid request',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id',
    describeRoute({
      summary: 'Update a customer',
      operationId: 'updateCustomer',
      description:
        'Update the attributes of a specific customer.\n\nAll request body fields are optional. Only the fields provided will be updated.\n\n<details>\n<summary>AFT processing requirements</summary>\n\nFor merchants in the following industries, `full_name` and `date_of_birth` are required for Account Funding Transaction (AFT) processing:\n\n| Industry | Required fields |\n| -------- | --------------- |\n| Crypto | `full_name`, `date_of_birth` |\n| Financial Institutions | `full_name`, `date_of_birth` |\n| Stored Value / Wallets | `full_name`, `date_of_birth` |\n\n</details>',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerV3Schema)),
              examples: { updated_customer: { $ref: '#/components/examples/Res-Customer-v3' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CustomerUpdateV2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods',
    describeRoute({
      summary: 'Retrieve payment method list of a customer',
      operationId: 'retrievePaymentMethodList',
      description:
        'Retrieve all the saved payment methods for a specific customer.\nThis can be useful in the following example cases:\n\n- To show what payment information is stored for the customer.\n- To try a different payment method if the first payment method fails when a recurring transaction occurs.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CustomerPaymentMethodsV2Schema)),
              examples: {
                list_of_payment_methods: {
                  $ref: '#/components/examples/Res-Customer-Payment-Methods-List',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          only_merchant: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    describeRoute({
      summary: "Retrieve a customer's payment method",
      operationId: 'retrievePaymentMethod',
      description: 'Retrieve the information of a specific saved payment method for a customer.  ',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodV4Schema)),
              examples: {
                retrieved_card: { $ref: '#/components/examples/Res-Customer-Payment-Method-Card' },
                retrieved_revolut_pay: {
                  $ref: '#/components/examples/Res-Customer-Payment-Method-Revolut-Pay',
                },
                retrieved_sepa_direct_debit: {
                  $ref: '#/components/examples/Res-Customer-Payment-Method-Sepa-Direct-Debit',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          payment_method_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    describeRoute({
      summary: "Delete a customer's payment method",
      operationId: 'deletePaymentMethod',
      description:
        "Delete a specific saved payment method. The payment method is completely removed from the customer's saved payment methods.\n\nTo reuse a deleted payment method, direct your customer to the checkout page to save their card details again.",
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Invalid request',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          payment_method_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/customers/:customer_id/payment-methods/:payment_method_id',
    describeRoute({
      summary: "Update a customer's payment method",
      operationId: 'updatePaymentMethod',
      description:
        "Update the attributes of a specific saved payment method for a customer.\n\n:::info\nUpdating `saved_for` to `customer` is a one-way operation — you can't change it back to `merchant`.\n\nOnce updated, this payment method can no longer be used for merchant-initiated transactions (MIT), for example, to charge recurring payments. It can only be used when the customer is on the checkout page.\n\nFor more information, see:\n- [Pay for an order](https://developer.revolut.com/docs/api/merchant/2024-09-01#pay-order)\n- [Charge a customer's saved payment method](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/charge-saved-payment-method)\n:::",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentMethodV4Schema)),
              examples: {
                updated_card: { $ref: '#/components/examples/Res-Customer-Payment-Method-Card' },
                updated_revolut_pay: {
                  $ref: '#/components/examples/Res-Customer-Payment-Method-Revolut-Pay',
                },
                updated_sepa_direct_debit: {
                  $ref: '#/components/examples/Res-Customer-Payment-Method-Sepa-Direct-Debit',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Customers'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customer_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          payment_method_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentMethodUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes',
    describeRoute({
      summary: 'Retrieve a dispute list',
      operationId: 'retrieveDisputeList',
      servers: [
        { description: 'Production server (uses live data)', url: 'https://merchant.revolut.com' },
      ],
      description:
        'Retrieve a list of disputes associated with your merchant account. \n\n:::note\nThis endpoint is only available in **Production** environment.\n:::\n\nYou can also use the query parameters for:\n  \n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the diputes that you want to retrieve, for example, only retrieve the disputes that have a specific state. <br/><br/>Parameters used for filtering:<br/><ul><li>`from_created_date`</li><li>`to_created_date`</li><li>`payment_id`</li><li>`state`</li></ul> | View the disputes without loading all of them at once, for example, return a specified number of disputes per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`from_created_date` or `to_created_date`</li></ul> |',
      responses: {
        '200': {
          description: 'List of disputes retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisputesSchema)),
              examples: { dispute_list: { $ref: '#/components/examples/Res-Dispute-List' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'validation',
                message: 'limit must be between 1 and 500',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Disputes'],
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: Schema.optionalKey(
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
                Schema.Array(Schema.Literals(['needs_response', 'under_review', 'won', 'lost'])),
              ),
            ),
          ),
          payment_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/disputes/:dispute_id',
    describeRoute({
      summary: 'Retrieve a dispute',
      operationId: 'retrieveDispute',
      servers: [
        { description: 'Production server (uses live data)', url: 'https://merchant.revolut.com' },
      ],
      description:
        'Retrieve the details of a specific dispute by its ID.\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisputeSchema)),
              examples: {
                card_dispute: { $ref: '#/components/examples/Res-Dispute-Card' },
                sepa_direct_debit_dispute: {
                  $ref: '#/components/examples/Res-Dispute-Sepa-Direct-Debit',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Missing Revolut-Api-Version header',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested resource is not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/accept',
    describeRoute({
      summary: 'Accept a dispute',
      operationId: 'acceptDispute',
      servers: [
        { description: 'Production server (uses live data)', url: 'https://merchant.revolut.com' },
      ],
      description:
        'Marks a specific dispute as accepted.\n\nAfter accepting a dispute, you cannot challenge it.\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      responses: {
        '204': { description: 'Dispute accepted successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Missing Revolut-Api-Version header',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested resource is not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/evidences',
    describeRoute({
      summary: 'Upload evidence for a dispute',
      operationId: 'uploadDisputeEvidence',
      servers: [
        { description: 'Production server (uses live data)', url: 'https://merchant.revolut.com' },
      ],
      description:
        'Allows uploading a single evidence file for a specific dispute.\n\nUse these evidences to provide proof for claims when challenging a dispute.\n\n:::warning\n**Limitations:**\n  - Maximum `100` uploaded files are allowed per dispute.\n  - Maximum file size: `10MB`.\n  - Allowed file types: `PDF`, `PNG`, `JPEG`.\n:::\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      responses: {
        '200': {
          description: 'Evidence uploaded successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DisputeEvidenceSchema)),
              examples: {
                evidence_uploaded: { $ref: '#/components/examples/Res-Dispute-Evidence' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Missing Revolut-Api-Version header',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested resource is not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '413': {
          description: 'Request Entity Too Large',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'max_uploaded_file_size_limit_exceeded',
                message: 'The uploaded file exceeds the maximum allowed size of 10MB',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '415': {
          description: 'Unsupported Media Type',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unsupported_media_type',
                message: 'The uploaded file type is not supported. Allowed types: PDF, PNG, JPEG',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          'content-type': Schema.String,
        }),
      ),
    ),
    validator('form', Schema.toStandardSchemaV1(DisputeEvidenceCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/disputes/:dispute_id/challenge',
    describeRoute({
      summary: 'Challenge a dispute',
      operationId: 'challengeDispute',
      servers: [
        { description: 'Production server (uses live data)', url: 'https://merchant.revolut.com' },
      ],
      description:
        'Allows challenging a dispute with a reason, comment and associated evidences.\n\nUse the uploaded evidences to provide proof for the challenge.\n\nA dispute previously accepted, cannot be challenged.\n\n:::note\nThis endpoint is only available in **Production** environment.\n:::',
      responses: {
        '204': { description: 'Dispute challenged successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Missing Revolut-Api-Version header',
                timestamp: 1601296792533,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested resource is not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Disputes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dispute_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DisputeChallengeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payments/:payment_id',
    describeRoute({
      summary: 'Retrieve payment details',
      operationId: 'retrievePaymentDetails',
      description:
        "Retrieve information about a specific payment, based on the payment's ID.\n\nUse this endpoint to track a payment's lifecycle, for example:\n  - When you develop a [1-click checkout process](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/checkout-with-saved-card)\n  - When you build a [subscription management system](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/save-payment-methods/subscription-management)",
      responses: {
        '200': {
          description: 'Payment details',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentRetrievalV2Schema)),
              examples: {
                revolut_pay_saved: {
                  summary: 'Payment completed via Revolut Pay (card, saved details)',
                  value: {
                    id: '6633855a-0e4f-a768-8b2c-e765d8872505',
                    state: 'captured',
                    created_at: '2024-05-02T12:21:46.638369Z',
                    updated_at: '2024-05-02T12:21:55.198089Z',
                    token: '0b277730-8b3c-48d4-ab63-8903f40ee520',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 77,
                    settled_currency: 'GBP',
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 23, currency: 'GBP' }],
                    payment_method: {
                      id: '6633855a-3b39-ad95-9782-cd1327ffa0e7',
                      type: 'revolut_pay_card',
                      fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
                      card_brand: 'visa',
                      funding: 'credit',
                      card_country_code: 'MT',
                      card_bin: '123456',
                      card_last_four: '1234',
                      card_expiry: '12/28',
                      cardholder_name: 'Example Holder',
                      checks: { three_ds: { eci: '06', state: 'verified', version: 2 } },
                    },
                    order_id: '66338534-28a7-a68e-b312-43722430df1b',
                  },
                },
                revolut_pay_not_saved: {
                  summary: 'Payment completed via Revolut Pay (account, not saved details)',
                  value: {
                    id: '66338688-fd73-a358-a82d-97da413c5325',
                    state: 'captured',
                    created_at: '2024-05-02T12:26:48.134039Z',
                    updated_at: '2024-05-02T12:26:49.514594Z',
                    token: '8061e645-35e0-42bb-8318-603abaeab7b7',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 79,
                    settled_currency: 'GBP',
                    billing_address: {
                      street_line_1: '123 Example Street',
                      street_line_2: 'Building A, 3rd Floor',
                      city: 'Example City',
                      region: 'Example Region',
                      country_code: 'GB',
                      postcode: 'E14 4HD',
                    },
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 21, currency: 'GBP' }],
                    payment_method: {
                      type: 'revolut_pay_account',
                      commercial: false,
                      fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
                    },
                    order_id: '6633865d-d911-a98c-8715-425f8731640c',
                  },
                },
                apple_tap_to_pay: {
                  summary: 'Payment declined via Apple Tap to Pay',
                  value: {
                    id: '66338688-fd73-a358-a82d-97da413c5325',
                    state: 'declined',
                    created_at: '2024-05-02T12:26:48.134039Z',
                    updated_at: '2024-05-02T12:26:49.514594Z',
                    token: '8061e645-35e0-42bb-8318-603abaeab7b7',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 79,
                    settled_currency: 'GBP',
                    billing_address: {
                      street_line_1: '123 Example Street',
                      street_line_2: 'Building A, 3rd Floor',
                      city: 'Example City',
                      region: 'Example Region',
                      country_code: 'GB',
                      postcode: 'E14 4HD',
                    },
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 21, currency: 'GBP' }],
                    payment_method: {
                      type: 'apple_tap_to_pay',
                      failure_reason: 'pin_data_required',
                    },
                    order_id: '6633865d-d911-a98c-8715-425f8731640c',
                  },
                },
                apple_pay: {
                  summary: 'Payment completed via Apple Pay',
                  value: {
                    id: '66338688-fd73-a358-a82d-97da413c5325',
                    state: 'captured',
                    created_at: '2024-05-02T12:26:48.134039Z',
                    updated_at: '2024-05-02T12:26:49.514594Z',
                    token: '8061e645-35e0-42bb-8318-603abaeab7b7',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 79,
                    settled_currency: 'GBP',
                    billing_address: {
                      street_line_1: '123 Example Street',
                      street_line_2: 'Building A, 3rd Floor',
                      city: 'Example City',
                      region: 'Example Region',
                      country_code: 'GB',
                      postcode: 'E14 4HD',
                    },
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 21, currency: 'GBP' }],
                    payment_method: {
                      type: 'apple_pay',
                      fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
                    },
                    order_id: '6633865d-d911-a98c-8715-425f8731640c',
                  },
                },
                google_pay: {
                  summary: 'Payment completed via Google Pay',
                  value: {
                    id: '66338688-fd73-a358-a82d-97da413c5325',
                    state: 'captured',
                    created_at: '2024-05-02T12:26:48.134039Z',
                    updated_at: '2024-05-02T12:26:49.514594Z',
                    token: '8061e645-35e0-42bb-8318-603abaeab7b7',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 79,
                    settled_currency: 'GBP',
                    billing_address: {
                      street_line_1: '123 Example Street',
                      street_line_2: 'Building A, 3rd Floor',
                      city: 'Example City',
                      region: 'Example Region',
                      country_code: 'GB',
                      postcode: 'E14 4HD',
                    },
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 21, currency: 'GBP' }],
                    payment_method: {
                      type: 'google_pay',
                      fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
                    },
                    order_id: '6633865d-d911-a98c-8715-425f8731640c',
                  },
                },
                card_payment_saved: {
                  summary: 'Payment completed via card (saved details)',
                  value: {
                    id: '663387f1-1c2e-a295-b143-9f1fb1eec175',
                    state: 'captured',
                    created_at: '2024-05-02T12:32:49.033945Z',
                    updated_at: '2024-05-02T12:32:57.003519Z',
                    token: '294358bf-3818-49b2-aacc-7ca971f52695',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 79,
                    settled_currency: 'GBP',
                    billing_address: {
                      street_line_1: '123 Example Street',
                      street_line_2: 'Building A, 3rd Floor',
                      city: 'Example City',
                      region: 'Example Region',
                      country_code: 'GB',
                      postcode: 'E14 4HD',
                    },
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 21, currency: 'GBP' }],
                    payment_method: {
                      id: '663387f1-c91e-a464-908a-1cc4548ebc6a',
                      type: 'card',
                      fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
                      card_brand: 'visa',
                      funding: 'credit',
                      card_country_code: 'GB',
                      card_bin: '123456',
                      card_last_four: '1234',
                      card_expiry: '12/30',
                      cardholder_name: 'Test Holder',
                      checks: {
                        three_ds: { eci: '06', state: 'verified', version: 2 },
                        cvv_verification: 'match',
                        address: 'match',
                        postcode: 'match',
                        cardholder: 'n_a',
                      },
                    },
                    order_id: '663387bd-8484-ac57-93a7-3751dc154bbc',
                  },
                },
                sepa_direct_debit: {
                  summary: 'Payment via SEPA Direct Debit (pending)',
                  value: {
                    id: '63dd0e4a-42c4-a1a6-ab2c-6ac9d255ca4b',
                    state: 'pending',
                    created_at: '2024-05-02T12:32:49.033945Z',
                    updated_at: '2024-05-02T12:32:57.003519Z',
                    token: '294358bf-3818-49b2-aacc-7ca971f52695',
                    amount: 100,
                    currency: 'EUR',
                    risk_level: 'low',
                    payment_method: {
                      type: 'sepa_direct_debit',
                      debtor_iban_last_four: '1234',
                      debtor_name: 'John Doe',
                      mandate_reference: 'A1B2C3D4E5F6A1B2C3D4E5F6A1B2C3D4',
                    },
                    order_id: '63dd0e3f-7b84-ab5c-927c-1a06f7c9583a',
                  },
                },
                card_payment_not_saved: {
                  summary: 'Payment completed via card (not saved details)',
                  value: {
                    id: '663387f1-1c2e-a295-b143-9f1fb1eec175',
                    state: 'captured',
                    created_at: '2024-05-02T12:32:49.033945Z',
                    updated_at: '2024-05-02T12:32:57.003519Z',
                    token: '294358bf-3818-49b2-aacc-7ca971f52695',
                    amount: 100,
                    currency: 'GBP',
                    settled_amount: 79,
                    settled_currency: 'GBP',
                    billing_address: {
                      street_line_1: '123 Example Street',
                      street_line_2: 'Building A, 3rd Floor',
                      city: 'Example City',
                      region: 'Example Region',
                      country_code: 'GB',
                      postcode: 'E14 4HD',
                    },
                    risk_level: 'low',
                    fees: [{ type: 'acquiring', amount: 21, currency: 'GBP' }],
                    payment_method: {
                      type: 'card',
                      fingerprint: '1JAllfQY4POhBV8DaddAQ4LC5RbMP8LMLvUdJW4s5JY=',
                      card_brand: 'visa',
                      funding: 'credit',
                      card_country_code: 'GB',
                      card_bin: '123456',
                      card_last_four: '1234',
                      card_expiry: '12/30',
                      cardholder_name: 'Test Holder',
                      checks: {
                        three_ds: { eci: '06', state: 'verified', version: 2 },
                        cvv_verification: 'match',
                        address: 'match',
                        postcode: 'match',
                        cardholder: 'n_a',
                      },
                    },
                    order_id: '663387bd-8484-ac57-93a7-3751dc154bbc',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The date and time the error happened.',
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'example-1': {
                  value: {
                    errorId: '94b27660-fdda-49ec-8b85-cd46a068ade0',
                    timestamp: 1601296792533,
                  },
                },
              },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errorId: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The ID of the error. You can share this ID with Revolut\nsupport for troubleshooting.',
                      }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The date and time the error happened.',
                      }),
                    ),
                    code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
              examples: {
                'example-1': {
                  value: {
                    errorId: '94b27660-fdda-49ec-8b85-cd46a068ade0',
                    timestamp: 1601296792533,
                    code: 1024,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Payments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payment_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans',
    describeRoute({
      summary: 'Retrieve a subscription plan list',
      operationId: 'retrieveSubscriptionPlanList',
      description:
        'Retrieve all subscription plans configured for your merchant account. You can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the subscription plans that you want to retrieve, for example, only retrieve plans created within a specific date range. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li></ul> | View the subscription plans without loading all of them at once, for example, return a specified number of plans per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'List of subscription plans retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionPlansSchema)),
              examples: {
                plans_list: { $ref: '#/components/examples/Res-Subscription-Plans-List' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-plans',
    describeRoute({
      summary: 'Create a subscription plan',
      operationId: 'createSubscriptionPlan',
      description:
        'Create a new subscription plan with one or more pricing variations.\n\nA subscription plan defines the billing structure for subscriptions. Each plan can have multiple variations (e.g., monthly vs. yearly), and each variation can have multiple billing phases (e.g., trial period followed by regular billing). These plans are designed for flexibility, allowing you to combine fixed recurring fees with unit-based or usage-based charges into a single, unified subscription.\n\n## How subscription plans work\n\nA subscription plan consists of four hierarchical levels:\n\n1. **Plan**: The top-level container (e.g., "Standard Plan")\n1. **Variations**: Different pricing options (e.g., monthly vs. yearly)\n1. **Phases**: Sequential billing stages within each variation\n1. **Subscription items**: Individual line items within a phase that define **how** to charge (e.g., a base fee plus per-unit charges)\n\n### Phases and billing items\n\nIf a `trial_duration` is defined at the variation level, billing phases begin immediately after the trial ends. Phases execute in sequence based on their `ordinal` value (1, 2, 3, etc.):\n\n| Concept | Behaviour |\n| ------- | --------- |\n| **Cycle control** | Each phase has a `cycle_duration` (e.g., `P1M` for monthly). Use `cycle_count` to limit how many cycles occur; if `null` or omitted, the phase runs indefinitely. |\n| **Sequential transition** | When a phase completes its cycles, the subscription advances to the next `ordinal`. If no next phase exists, the subscription stops automatically. |\n| **Item composition** | Each phase contains one or more `subscription_items` defining how charges are calculated: **flat** items apply a fixed cost multiplied by `quantity`; **usage** items are metered at the end of the cycle based on reported consumption. |\n\n:::tip [Example: Multi-item billing]\nA plan combining a **base platform fee** and **monthly user licenses**:\n\n**Variation:** `Monthly Team`\n\n**Phase 1** — `ordinal: 1`, `cycle_duration: P1M`\n\n| Item | Type | `amount` | `quantity` |\n| ---- | ---- | -------- | ---------- |\n| **Base platform fee** | `flat` | `4900` (£49.00) | `1` |\n| **User licenses** | `flat` | `1000` (£10.00 per unit) | `5` |\n\nThe customer is billed a fixed platform fee plus £10.00 for each of their 5 active licenses every month.\n:::',
      tags: ['Subscriptions'],
      responses: {
        '201': {
          description: 'Subscription plan created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionPlanSchema)),
              examples: {
                simple_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Simple' },
                trial_plan_with_duration: {
                  $ref: '#/components/examples/Res-Subscription-Plan-With-Trial-Duration',
                },
                limited_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Limited' },
                usage_base_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Usage-Base' },
                hybrid_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Hybrid' },
                package_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Package' },
                items_plan: { $ref: '#/components/examples/Res-Subscription-Plan-With-Items' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionPlanCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-plans/:subscription_plan_id',
    describeRoute({
      summary: 'Retrieve a subscription plan',
      operationId: 'retrieveSubscriptionPlan',
      description:
        'Retrieve a specific subscription plan by its unique identifier.\n\nA subscription plan contains **variations** (different pricing options like monthly vs. yearly), and each variation contains **phases** (sequential billing stages).\n\nPhases execute based on their `ordinal` value. When a phase completes its `cycle_count`, the subscription moves to the next phase. If `cycle_count` is `null` or omitted, the phase continues indefinitely.\n\n:::note\nIf a `trial_duration` is defined, phases begin immediately after the trial ends.\n:::',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'Subscription plan retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionPlanSchema)),
              examples: {
                simple_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Simple' },
                trial_plan_with_duration: {
                  $ref: '#/components/examples/Res-Subscription-Plan-With-Trial-Duration',
                },
                limited_plan: { $ref: '#/components/examples/Res-Subscription-Plan-Limited' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Subscription plan not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_plan_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions',
    describeRoute({
      summary: 'Retrieve a subscription list',
      operationId: 'retrieveSubscriptionList',
      description:
        'Retrieve all subscriptions for the merchant account. You can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the subscriptions that you want to retrieve, for example, only retrieve subscriptions created within a specific date range or with a specific external reference. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li><li>`external_reference`</li></ul> | View the subscriptions without loading all of them at once, for example, return a specified number of subscriptions per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'List of subscriptions retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionsSchema)),
              examples: {
                subscriptions_list: { $ref: '#/components/examples/Res-Subscriptions-List' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          external_reference: Schema.optionalKey(Schema.String),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions',
    describeRoute({
      summary: 'Create a subscription',
      operationId: 'createSubscription',
      description:
        "Create a new subscription for a customer using a subscription plan variation.\n\nThere are several supported flows for creating and activating subscriptions, depending on your integration needs.\n\n:::note\nThe customer must already exist in the API. The `customer_id` is required for all subscription flows.\n:::\n\n<details>\n<summary>\n\n#### Flow 1: Hosted Payment Page (HPP)\n\n</summary>\n\nUse this flow to redirect the customer to Revolut's Hosted Payment Page to complete the first payment and save their payment method.\n\n**Backend flow:**\n1. Create a subscription with optional `setup_order_redirect_url`:\n\n   | `setup_order_redirect_url` | Behaviour |\n   | -------------------------- | --------- |\n   | **Provided** | The setup order's `redirect_url` field is set to this value. |\n   | **Omitted** | The setup order uses Revolut's default redirect behaviour. |\n\n1. The subscription is created in a `pending` state with a `setup_order_id` in the response.\n1. [Retrieve the order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) using `setup_order_id` as the `order_id` in the path to get the `checkout_url`.\n1. Redirect the customer to the `checkout_url` for the Hosted Payment Page.\n\n**Customer flow:**\n1. Customer is redirected to Revolut's Hosted Payment Page.\n1. Customer completes payment on the HPP, and their payment method is saved.\n1. Customer redirect after payment depends on your setup:\n\n   | `setup_order_redirect_url` | Customer redirect |\n   | -------------------------- | ----------------- |\n   | **Provided** | Customer is redirected to your custom URL. |\n   | **Omitted** | Customer sees the default Revolut completion screen. |\n\n**Key characteristics:**\n- Customer completes payment on Revolut's hosted page\n- Payment method is automatically saved for future billing cycles\n- Optional custom redirect after payment\n- Best for web-based integrations\n\n</details>\n\n<details>\n\n<summary>\n\n#### Flow 2: Widget or card-not-present (CNP) payment\n\n</summary>\n\nUse this flow when you want to embed the payment experience directly on your website using one of Revolut's payment widgets or handle card-not-present payments.\n\n**Backend flow:**\n1. Create a subscription with minimal required parameters.\n1. The subscription is created in a `pending` state with a `setup_order_id` in the response.\n1. [Retrieve the order](https://developer.revolut.com/docs/api/merchant/2024-09-01#retrieve-order) using `setup_order_id` as the `order_id` in the path to get order details for your integration.\n1. Integrate your payment solution (widget, SDK, or CNP method) on your frontend, ensuring it's configured to save the customer's payment method for recurring billing.\n\n**Customer flow:**\n1. Customer stays on your website/application.\n1. Customer completes payment, and their payment method is saved for future billing cycles.\n\n**Key characteristics:**\n- Payment experience embedded directly in your application\n- Customer never leaves your website\n- Payment method is saved for future billing cycles\n- Best for native mobile apps or fully custom web experiences\n\n</details>",
      tags: ['Subscriptions'],
      responses: {
        '201': {
          description: 'Subscription created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)),
              examples: {
                with_setup_order: { $ref: '#/components/examples/Res-Subscription-Setup-Order' },
                with_setup_order_no_url: {
                  $ref: '#/components/examples/Res-Subscription-Setup-Order-No-URL',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id',
    describeRoute({
      summary: 'Retrieve a subscription',
      operationId: 'retrieveSubscription',
      description:
        'Retrieve a subscription by its unique identifier.\n\nUse this endpoint to get the current state and details of a specific subscription.',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'Subscription retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)),
              examples: {
                active_subscription: { $ref: '#/components/examples/Res-Subscription-Active' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Subscription not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscriptions/:subscription_id',
    describeRoute({
      summary: 'Update a subscription',
      operationId: 'updateSubscription',
      description:
        "Update a subscription's details.\n\nYou can update a subscription and specific parameters based on the value of the `state` parameter:\n\n| State parameter value | Modifiable parameters |\n| --------------------- | --------------------- |\n| `pending`, `active`, `overdue`, `paused` | You can modify all listed parameters. |\n| `cancelled`, `finished` | You cannot modify parameters. These are final states. |\n\n**Common use cases:**\n- **Update external reference**: When you need to sync with updated customer records in your system, correct an initial reference value, or re-map the subscription to a different internal tracking ID to maintain consistency with your database.",
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'Subscription updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)),
              examples: {
                updated_subscription: { $ref: '#/components/examples/Res-Subscription-Active' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Subscription not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/cancel',
    describeRoute({
      summary: 'Cancel a subscription',
      operationId: 'cancelSubscription',
      description:
        'Cancel a subscription.\n\nYou can cancel a subscription in any state except `cancelled` or `finished`. When you cancel a subscription, it will be marked as `cancelled` and no further billing cycles will be created. Any pending orders will be cancelled.',
      tags: ['Subscriptions'],
      responses: {
        '204': { description: 'Subscription cancelled successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Subscription not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-plan',
    describeRoute({
      summary: 'Change a subscription plan',
      operationId: 'changeSubscriptionPlan',
      description:
        "Schedule a plan change for a subscription. The change is applied at the end of the current billing cycle.\n\n### Use cases\n\n- **Plan upgrades:** Moving a customer to a higher-tier plan with more features or capacity.\n- **Plan downgrades:** Moving a customer to a lower-tier plan that better fits their usage and budget.\n- **Customer requests:** Accommodating a customer's request to switch to a different plan variation.\n\n### How it works\n\nWhen you schedule a plan change, the subscription continues operating under its current plan variation until the current billing cycle ends. At that point, the next cycle is created under the new plan variation.\n\n- **Scheduled change:** The plan change is scheduled to take effect `at_cycle_end`. The current cycle completes normally, and the new plan variation applies starting from the next cycle.\n- **Plan variation phases:** Some plan variations are divided into phases - distinct pricing or duration periods within a single variation. If the target plan variation has multiple phases, use `plan_variation_phase_id` to specify which phase to start from. If omitted, the change starts from the first phase.\n- **Trial periods:** If the target plan variation includes a trial period, it is skipped when changing plans. Trial periods only apply when a subscription is first created.\n- **Subsequent cycles:** After the transition, future cycles follow the cadence and pricing defined by the new plan variation.",
      tags: ['Subscriptions'],
      responses: {
        '204': { description: 'Plan change scheduled successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                immediate_not_supported: {
                  summary: 'Immediate plan change not supported',
                  value: {
                    code: 'bad_request',
                    message:
                      "Immediate plan change is not supported. Please provide 'scheduled' field (e.g. 'at_cycle_end')",
                    timestamp: 1601296792533,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Subscription not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                subscription_finished: {
                  summary: 'Subscription is finished',
                  value: {
                    code: 'subscription_finished',
                    message: 'The subscription is finished',
                    timestamp: 1601296792533,
                  },
                },
                next_cycle_exists: {
                  summary: 'Next cycle already exists with a different plan variation',
                  value: {
                    code: 'subscription_cycle_next_cycle_exists',
                    message: 'Next cycle already exists with a different plan variation',
                    timestamp: 1601296792533,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionChangePlanSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscriptions/:subscription_id/change-renewal-date',
    describeRoute({
      summary: 'Update a subscription renewal date',
      operationId: 'updateSubscriptionRenewalDate',
      description:
        "Reschedule the upcoming payment date for an active subscription cycle. This is a command endpoint — the renewal date is not a direct field on the Subscription resource, but is derived from the current active cycle's `end_date`.\n\n### Use cases\n\n- **Payment extensions:** Granting a customer more time to pay.\n- **Service delays:** Adjusting the billing date if service delivery is delayed.\n- **Billing alignment:** Moving a payment date to better suit a customer's financial schedule.\n\n### How it works\n\nExtending the current cycle's `end_date` naturally postpones the start of the next cycle and its associated payment trigger, providing flexibility for both the merchant and the customer.\n\nThe relationship between the cycle end and the billing execution depends on the plan type:\n\n- **Non-usage plans:** The next cycle's start date is the same as the billing date. The moment the current cycle ends, the next cycle begins and the payment is attempted.\n- **Usage-based plans (buffer & overlap):** To allow merchants time to finalize usage data, the billing date is scheduled after the cycle `end_date`.\n    - Usage continues to be aggregated until the updated `end_date`.\n    - When the current cycle (Cycle 1) reaches its updated `end_date`, **Cycle 2 starts immediately** to ensure no service interruption.\n    - The billing for Cycle 1 occurs a few hours later (12-hour buffer). This window allows you to upload or edit usages for the period that just ended while the customer is already technically in their next cycle.\n    - Rescheduling the `renewal_date` pushes this entire sequence—the end of Cycle 1, the start of Cycle 2, and the delayed billing trigger—further into the future.\n\nSubsequent cycles resume the original plan cadence (e.g., monthly) from the new date.",
      tags: ['Subscriptions'],
      responses: {
        '204': { description: 'Renewal date updated successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Subscription not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity (business rule violation)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                subscription_finished: {
                  summary: 'Subscription is finished',
                  value: {
                    code: 'subscription_finished',
                    message: 'The subscription is finished',
                    timestamp: 1601296792533,
                  },
                },
                next_cycle_exists: {
                  summary: 'Next cycle already exists',
                  value: {
                    code: 'subscription_cycle_next_cycle_exists',
                    message: 'Cannot change cycle end date when next cycle already exists',
                    timestamp: 1601296792533,
                  },
                },
                end_date_too_early: {
                  summary: 'Renewal date is too early',
                  value: {
                    code: 'subscription_cycle_end_date_too_early',
                    message: 'The end date is too early',
                    timestamp: 1601296792533,
                  },
                },
                end_date_too_far: {
                  summary: 'Renewal date is too far in the future',
                  value: {
                    code: 'subscription_cycle_end_date_too_far',
                    message: 'The end date is too far in the future',
                    timestamp: 1601296792533,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateRenewalDateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles',
    describeRoute({
      summary: 'Retrieve a subscription cycle list',
      operationId: 'retrieveSubscriptionCycleList',
      description:
        'Retrieve all billing cycles for a specific subscription. \n\nYou can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the subscription cycles that you want to retrieve, for example, only retrieve cycles that started within a specific date range. <br/><br/>Parameters used for filtering:<br/><ul><li>`from`</li><li>`to`</li></ul> | View the subscription cycles without loading all of them at once, for example, return a specified number of cycles per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'List of subscription cycles retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionCyclesSchema)),
              examples: {
                cycles_list: { $ref: '#/components/examples/Res-Subscription-Cycles-List' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Subscription not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscriptions/:subscription_id/cycles/:cycle_id',
    describeRoute({
      summary: 'Retrieve a subscription cycle',
      operationId: 'retrieveSubscriptionCycle',
      description:
        'Retrieve a specific billing cycle for a subscription by its unique identifier.\n\nUse this endpoint to get the details and current state of a particular billing cycle.',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'Subscription cycle retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionCycleSchema)),
              examples: {
                finished_cycle: { $ref: '#/components/examples/Res-Subscription-Cycle-Finished' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Subscription cycle not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
          cycle_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages',
    describeRoute({
      summary: 'Retrieve a subscription usage list',
      operationId: 'retrieveSubscriptionUsageList',
      description:
        'Retrieve all usage records for the merchant account. Results are ordered by `usage_date`, unlike other list endpoints which order by `created_at`. You can use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the usage records that you want to retrieve, for example, only retrieve records for a specific subscription or billing cycle. <br/><br/>Parameters used for filtering:<br/><ul><li>`subscription_id`</li><li>`subscription_cycle_id`</li><li>`from_usage_date`</li><li>`to_usage_date`</li></ul> | View usage records without loading all of them at once, for example, return a specified number of records per page. <br/><br/>Parameters used for pagination:<br/><ul><li>`limit`</li><li>`page_token`</li></ul> |',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'List of subscription usages retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionUsagesSchema)),
              examples: { usage_list: { $ref: '#/components/examples/Res-Usage-List' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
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
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          from_usage_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_usage_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          subscription_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          subscription_cycle_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page_token: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/subscription-usages',
    describeRoute({
      summary: 'Create a subscription usage',
      operationId: 'createSubscriptionUsage',
      description:
        "Report a unit of consumption against a usage-based subscription item. Revolut accumulates reported records throughout the billing cycle and processes the charge after the cycle's `usage_cutoff_date`.\n\n### Resolve the billing cycle\n\nRevolut automatically identifies the applicable billing cycle from the `usage_date` you provide. The following submission windows are accepted:\n\n| Window | Rule |\n| ------ | ---- |\n| Active cycle | `usage_date` falls within the current cycle (`start_date ≤ usage_date < end_date`). |\n| Past cycle correction | `usage_date` falls within a recently ended cycle, and the request is made before that cycle's `usage_cutoff_date` (12 hours after `end_date` by default). |\n| Next upcoming cycle | `usage_date` falls within the one next future cycle. Revolut creates a `pending` cycle to hold the record until it becomes active. |\n\nAny `usage_date` outside these windows causes the request to be rejected.\n\n### How Revolut calculates the charge\n\nAfter the `usage_cutoff_date` passes, all records for each usage item are aggregated using the method defined on the subscription plan:\n\n| Method | Behaviour |\n| ------ | --------- |\n| `sum` | Totals all reported values during the cycle. Use for cumulative metrics (e.g., total GB transferred). |\n| `latest` | Uses the most recently reported value at the `usage_cutoff_date`. If no usages are reported during the cycle, the charge is 0. Use for gauge-style metrics (e.g., active seat count at month-end). |\n| `max` | Uses the highest value reported during the cycle. Use for capacity-based billing (e.g., peak concurrent connections). |\n\nThe aggregated total is multiplied by the unit price to produce the final charge.\n\n:::warning\nThe `Idempotency-Key` header is **required** for this endpoint. Providing a unique idempotency key ensures that duplicate requests due to retries or network issues do not result in duplicate usage records.\n:::",
      tags: ['Subscriptions'],
      responses: {
        '201': {
          description: 'Usage reported successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionUsageSchema)),
              examples: { usage_record: { $ref: '#/components/examples/Res-Subscription-Usage' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                item_code_not_found: {
                  summary: 'Subscription item code not found',
                  value: {
                    code: 'subscription_item_code_not_found',
                    message: "Subscription item code 'api_calls' not found for phase",
                    timestamp: 1743465600,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity (business rule violation)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                subscription_finished: {
                  summary: 'Subscription is finished',
                  value: {
                    code: 'subscription_finished',
                    message: 'Cannot add usage to a finished subscription',
                    timestamp: 1743465600,
                  },
                },
                usage_after_last_cycle: {
                  summary: 'Usage date after last cycle',
                  value: {
                    code: 'subscription_usage_after_last_cycle',
                    message: 'Usage date is after the last cycle',
                    timestamp: 1743465600,
                  },
                },
                usage_before_start: {
                  summary: 'Usage date before subscription start',
                  value: {
                    code: 'subscription_usage_before_subscription_start',
                    message: 'Usage date is before the subscription start date',
                    timestamp: 1743465600,
                  },
                },
                future_cycle_limit_exceeded: {
                  summary: 'Future cycle limit exceeded',
                  value: {
                    code: 'subscription_usage_future_cycle_limit_exceeded',
                    message: 'Cannot add usage for cycles too far in the future',
                    timestamp: 1743465600,
                  },
                },
                usage_locked: {
                  summary: 'Cycle is past the usage cutoff date',
                  value: {
                    code: 'subscription_usage_locked',
                    message: 'Cannot modify usage for a locked cycle',
                    timestamp: 1743465600,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          'idempotency-key': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUsageCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subscription-usages/:usage_id',
    describeRoute({
      summary: 'Retrieve a subscription usage',
      operationId: 'retrieveSubscriptionUsage',
      description:
        'Retrieve a usage record by its unique identifier.\n\nUse this endpoint to get the details of a specific usage that was reported or updated.',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'Usage record retrieved successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionUsageSchema)),
              examples: { usage_record: { $ref: '#/components/examples/Res-Subscription-Usage' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Usage not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/subscription-usages/:usage_id',
    describeRoute({
      summary: 'Delete a subscription usage',
      operationId: 'deleteSubscriptionUsage',
      description:
        'Delete a subscription usage record. This operation is only permitted while the billing cycle is still open.',
      tags: ['Subscriptions'],
      responses: {
        '204': { description: 'Usage deleted successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Usage not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity (business rule violation)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                usage_locked: {
                  summary: 'Cycle is past the usage cutoff date',
                  value: {
                    code: 'subscription_usage_locked',
                    message: 'Cannot modify usage for a locked cycle',
                    timestamp: 1743465600,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/subscription-usages/:usage_id',
    describeRoute({
      summary: 'Update a subscription usage',
      operationId: 'updateSubscriptionUsage',
      description: 'Update the quantity or metadata of a subscription usage record.',
      tags: ['Subscriptions'],
      responses: {
        '200': {
          description: 'Usage updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionUsageSchema)),
              examples: { updated_usage: { $ref: '#/components/examples/Res-Subscription-Usage' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Usage not found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity (business rule violation)',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                usage_locked: {
                  summary: 'Cycle is past the usage cutoff date',
                  value: {
                    code: 'subscription_usage_locked',
                    message: 'Cannot modify usage for a locked cycle',
                    timestamp: 1743465600,
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        default: {
          description: 'Error response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usage_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUsageUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts',
    describeRoute({
      summary: 'Retrieve a payout list',
      operationId: 'retrievePayoutList',
      description:
        'Retrieve all the payouts you made from your Merchant account. You can also use the query parameters for:\n\n  | Filtering | Pagination |\n  | --------- | ---------- |\n  | Filter the orders that you want to retrieve, for example, only retrieve the orders that have a specific email. <br/><br/>Parameters used for filtering:<br/><ul><li>`from_created_date`</li><li>`to_created_date`</li><li>`currency`</li><li>`state`</li></ul> | View the orders without loading all of them at once, for example, return a specified number of orders per page. <br/><br/>Parameters used for pagination: <br/><ul><li>`limit`</li></ul> |',
      responses: {
        '201': {
          description: 'Payouts retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PayoutSchema))),
              example: [
                {
                  id: 'a830020e-090c-4717-836d-37941a27ad12',
                  state: 'completed',
                  created_at: '2024-02-27T00:16:39.079285Z',
                  destination_type: 'current_pocket',
                  amount: 50000,
                  currency: 'GBP',
                },
                {
                  id: '66ffee42-7c4a-a15c-9a47-5dc67150386f',
                  state: 'processing',
                  created_at: '2024-02-26T17:16:39.079285Z',
                  destination_type: 'external_beneficiary',
                  amount: 10000,
                  currency: 'GBP',
                },
              ],
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Could not parse JSON',
                timestamp: 1721049596461,
              },
            },
          },
          headers: {},
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Payouts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 3, {
                expected: 'a string of 3 characters',
              }),
            ),
          ),
          limit: Schema.optionalKey(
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
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(500),
              ),
          ),
          from_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_created_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          state: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(PayoutStateSchema)),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payouts/:payout_id',
    describeRoute({
      summary: 'Retrieve a payout',
      operationId: 'retrievePayout',
      description:
        'Retrieve the details of a payout. Provide the unique payout ID, and the corresponding payout information is returned.',
      responses: {
        '200': {
          description: 'Payout retrieved',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayoutSchema)),
              example: {
                id: 'a830020e-090c-4717-836d-37941a27ad12',
                state: 'completed',
                created_at: '2024-02-27T00:16:39.079285Z',
                destination_type: 'current_pocket',
                amount: 50000,
                currency: 'GBP',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Missing Revolut-Api-Version header',
                timestamp: 1721049596461,
              },
            },
          },
          headers: {},
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'not_found',
                message: 'The requested resource is not found',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Payouts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payout_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2023-09-01',
            '2024-05-01',
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/report-runs',
    describeRoute({
      summary: 'Create a report run',
      operationId: 'createReportRun',
      description:
        'Start generating a report of all transactions that match the filter and options specified in the request body.\n\nUse the returned `report_run_id` and the [Retrieve report run details](https://developer.revolut.com/docs/api/merchant#retrieve-report-run) operation to check the status of the generation.\n\nAfter generation is done, use the [Download report file](https://developer.revolut.com/docs/api/merchant#download-report-file) operation to retrieve the CSV. The `file_url` in the completed report run object is the request URL for that endpoint and requires the same authorisation as any other Merchant API request. \n\n### Report types\n\nThe table below helps to choose the right report type for your use case:\n\n| Report type | What it covers |\n| ----------- | -------------- |\n| `custom_report` | Settled and processing transactions with configurable columns |\n| `settlement_report` | All settled transactions, with a configurable set of columns |\n| `payments_report` | All payments including failed and declined ones |\n| `payout_statement_report` | All transactions contributing to a specific payout |\n| `icpp_fee_breakdown_report` | IC++ fees per transaction for a specific IC++ charge |\n\n### IDs across report types\n\nEach report type uses a different primary ID, depending on which system the data comes from:\n\n| ID column | System | Report types |\n| --------- | ------ | ------------ |\n| `payment_id`, `id` | **Acquiring system** - identifies a payment attempt | `payments_report`, `icpp_fee_breakdown_report` |\n| `transaction_id` | **Core ledger** - identifies the settlement entry created when a payment is captured | `settlement_report`, `payout_statement_report`, `custom_report` |\n| `order_id` | **Both systems** - bridges the acquiring and ledger perspectives | `settlement_report`, `payments_report`, `payout_statement_report`, `custom_report` |',
      responses: {
        '201': {
          description: 'Report run created, report started generating',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportRunSchema)),
              examples: {
                report_run_processing: {
                  summary: 'Report run processing',
                  value: {
                    report_run_id: 'd6f6ef64-f668-4e64-8967-1cdf8afb2561',
                    status: 'processing',
                  },
                },
                report_run_completed: {
                  summary: 'Report run completed, report file ready',
                  value: {
                    report_run_id: 'd6f6ef64-f668-4e64-8967-1cdf8afb2561',
                    status: 'completed',
                    file_url:
                      'https://merchant.revolut.com/api/report-runs/d6f6ef64-f668-4e64-8967-1cdf8afb2561/file',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Report runs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          (() => {
            const M0 = ReportRunSettlementReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('settlement_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunCustomReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('custom_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunPaymentsReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('payments_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunPayoutReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('payout_statement_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
          (() => {
            const M0 = ReportRunIcppReportSchema
            const M1 = Schema.Struct({ type: Schema.Literal('icpp_fee_breakdown_report') })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id',
    describeRoute({
      summary: 'Retrieve a report run',
      operationId: 'retrieveReportRun',
      description:
        "Retrieve details of a report run, based on the `report_run_id`. \n\nUse this method to check the status of a report run.\n\nIf a report run's `status` is `completed`, the report file can be downloaded using the `file_url` for 24 hours after report generation finishes.\n\nOnce that 24-hour window elapses, the report run remains retrievable but transitions to `expired`, and the file can no longer be downloaded.",
      responses: {
        '200': {
          description: 'Report run found',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportRunSchema)),
              examples: {
                report_run_processing: {
                  summary: 'Report run processing',
                  value: {
                    report_run_id: 'd6f6ef64-f668-4e64-8967-1cdf8afb2561',
                    status: 'processing',
                  },
                },
                report_run_completed: {
                  summary: 'Report run completed',
                  value: {
                    report_run_id: 'd6f6ef64-f668-4e64-8967-1cdf8afb2561',
                    status: 'completed',
                    file_url:
                      'https://merchant.revolut.com/api/report-runs/d6f6ef64-f668-4e64-8967-1cdf8afb2561/file',
                  },
                },
                report_run_expired: {
                  summary: 'Report run expired',
                  value: {
                    report_run_id: 'd6f6ef64-f668-4e64-8967-1cdf8afb2561',
                    status: 'expired',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Report runs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_run_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/report-runs/:report_run_id/file',
    describeRoute({
      summary: 'Download report file',
      operationId: 'downloadReportFile',
      description:
        'Use this endpoint to download the generated report file.\n\nA generated report file is available for 24 hours after report generation finishes. After that, the report run becomes `expired` and the file can no longer be downloaded.\n\nThe response is a raw `text/csv` file. The first row contains the column headers. The columns included depend on the report type used when creating the report run, and the `options.columns` list if specified.\n\n### IDs across report types\n\nRevolut uses two separate ID systems across report types:\n\n| ID column | System | Report types |\n| --------- | ------ | ------------ |\n| `payment_id`, `id` | **Acquiring system** - identifies a payment attempt | `payments_report`, `icpp_fee_breakdown_report` |\n| `transaction_id` | **Core ledger** - identifies the settlement entry created when a payment is captured | `settlement_report`, `payout_statement_report`, `custom_report` |\n| `order_id` | **Both systems** - bridges the acquiring and ledger perspectives | `settlement_report`, `payments_report`, `payout_statement_report`, `custom_report` |\n\n:::tip\nA payment and its resulting ledger transaction represent the same event but have **different UUIDs**. To reconcile `payments_report` data against `settlement_report` data, join on `order_id`.\n:::\n\nUse the schema selector below to see the available columns for each report type.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/csv': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    ReportRunCsvSettlementSchema,
                    ReportRunCsvCustomSchema,
                    ReportRunCsvPaymentsSchema,
                    ReportRunCsvPayoutSchema,
                    ReportRunCsvIcppSchema,
                  ]),
                ),
              ),
              examples: {
                settlement_report: { $ref: '#/components/examples/Res-Settlement-Report' },
                custom_report: { $ref: '#/components/examples/Res-Custom-Report' },
                payments_report: { $ref: '#/components/examples/Res-Payments-Report' },
                payout_statement_report: { $ref: '#/components/examples/Res-Payout-Report' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Report runs'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          report_run_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks',
    describeRoute({
      summary: 'Retrieve a webhook list',
      operationId: 'retrieveWebhookList',
      description: 'Get a list of webhooks that you are currently subscribed to.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhooksSchema)),
              examples: { list_of_webhooks: { $ref: '#/components/examples/Res-Webhooks-List' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks',
    describeRoute({
      summary: 'Create a webhook',
      operationId: 'createWebhook',
      description:
        'Set up a webhook URL so that the Merchant API can push event notifications to the specified URL.\n\nEvents are delivered to the `url` provided in the request body - see the [Webhook event](https://developer.revolut.com/docs/api/merchant#webhook-webhook-event) operation for the payload schema.\n\n:::warning\nMerchants can register a **maximum of 10 webhook URLs**. If you attempt to register more than 10, the API will return a `422 - Unprocessable Content` error.\n\nEnsure your webhook registrations are necessary and within the allowed limit.\n:::',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookV2Schema)),
              examples: { created_webhook: { $ref: '#/components/examples/Res-Webhook-v2' } },
            },
          },
          links: {
            webhookEvent: {
              operationId: 'webhookEvent',
              description:
                'Webhook events are delivered to the `url` registered in this request\n(`{$request.body#/url}`), echoed back in the response (`{$response.body#/url}`).',
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Content',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WebhookCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/webhooks/:webhook_id',
    describeRoute({
      summary: 'Retrieve a webhook',
      operationId: 'retrieveWebhook',
      description: 'Get the details of a specific webhook, including its `signing_secret`.  ',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookV2Schema)),
              examples: { retrieved_webhook: { $ref: '#/components/examples/Res-Webhook-v2' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/webhooks/:webhook_id',
    describeRoute({
      summary: 'Delete a webhook',
      operationId: 'deleteWebhook',
      description: 'Delete a webhook so that events are no longer sent to the specified URL.',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Invalid request',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/webhooks/:webhook_id',
    describeRoute({
      summary: 'Update a webhook',
      operationId: 'updateWebhook',
      description:
        'Update the URL or events for a specific webhook.\n\nAll request body fields are optional. Only the fields provided will be updated.  ',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookV2Schema)),
              examples: { updated_webhook: { $ref: '#/components/examples/Res-Webhook-v2' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WebhookUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/webhooks/:webhook_id/rotate-signing-secret',
    describeRoute({
      summary: 'Rotate a webhook signing secret',
      operationId: 'rotateWebhookSigningSecret',
      description:
        'Rotate the `signing_secret` for a specific webhook.\n\nThe updated signing secret is returned in the response as part of the full webhook object.\n\n:::info\nFor more information, see [Tutorials: Verify the payload signature](https://developer.revolut.com/docs/guides/merchant/monitor-and-observe/webhooks/verify-the-payload-signature).\n:::',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookV2Schema)),
              examples: { updated_webhook: { $ref: '#/components/examples/Res-Webhook-v2' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.Literals([
            '2024-09-01',
            '2025-10-16',
            '2025-12-04',
            '2026-03-12',
            '2026-04-20',
            '2026-08-17',
            '2026-09-22',
            '2026-10-06',
          ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expiration_period: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
              ),
            ).annotate({
              description:
                'The expiration period of the signing secret in the [ISO 8601 format](https://en.wikipedia.org/wiki/ISO_8601#Durations).\n\nIf defined, when the signing secret is rotated, it continues to be valid until the expiration period passes.\n\nOtherwise, it is invalidated immediately.\n\nMaximum expiration period is 7 days.',
              jsonSchemaExamples: ['PT5H30M'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/register',
    describeRoute({
      summary: 'Register domain for Apple Pay',
      operationId: 'registerDomainApplePay',
      description:
        "Register your website's domain to accept payments via Apple Pay. \n\nBefore you call this endpoint, make sure that you have completed the following steps:\n\n1. Download the latest [domain validation file](https://assets.revolut.com/api-docs/merchant-api/files/apple-developer-merchantid-domain-association).\n1. Upload the domain validation file to your website in the following folder `/.well-known/`. For example, if your website is `example.com`, the file should be available on `example.com/.well-known/apple-developer-merchantid-domain-association`, where `apple-developer-merchantid-domain-association` indicates the name of the file.",
      responses: {
        '204': { description: 'Domain registered successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                error_message: {
                  summary: 'Error message',
                  value: {
                    code: 'validation',
                    message: 'Exactly one value must be supplied for client_id',
                    timestamp: 1721049596461,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Apple Pay merchant registration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            jsonSchemaExamples: ['revolut.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/apple-pay/domains/unregister',
    describeRoute({
      summary: 'Unregister domain for Apple Pay',
      operationId: 'unregisterDomainApplePay',
      description: "Unregister your website from Apple Pay's registered domains. ",
      responses: {
        '204': { description: 'Domain unregistered successfully' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                error_message: {
                  summary: 'Error message',
                  value: {
                    code: 'validation',
                    message: 'Exactly one value must be supplied for client_id',
                    timestamp: 1721049596461,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'unauthenticated',
                message: 'Authentication failed',
                timestamp: 1721049596461,
              },
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Apple Pay merchant registration'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description:
              'Domain name of your website without the scheme (i.e. without `http://` or `https://`).',
            jsonSchemaExamples: ['revolut.com'],
          }),
          reason: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'A short explanation why you remove the domain.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/synchronous-webhooks',
    describeRoute({
      summary: 'Retrieve a synchronous webhook list',
      operationId: 'retrieveSynchronousWebhookList',
      description:
        'Retrieve a list of synchronous webhook objects.\n\nYou can use this endpoint to see your different address validation endpoints registered to different locations.\n\n:::info\nFor more information about locations, see: [Merchant API: Locations](https://developer.revolut.com/docs/api/merchant#tag-locations).\n:::',
      responses: {
        '200': {
          description: 'Synchronous webhook list returned',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SynchronousWebhookSchema))),
              examples: {
                example_without_location: {
                  summary: 'List of synchronous webhooks',
                  value: [
                    {
                      id: 'f6abc4df-eb48-417c-8e75-f7c6d7ad394f',
                      signing_key: 'swsk_y5z3LEHYZ9ndote3qegzWD6uL4t1lfp1',
                      url: 'https://example.com/webhooks/validate-address',
                      event_type: 'fast_checkout.validate_address',
                    },
                    {
                      id: '5c08dcc1-cd60-4b7d-a255-e42d24d7365c',
                      signing_key: 'swsk_VsuFcq6FIpa9gOWUu0n2WxiCbsDHIJlN',
                      url: 'https://groceries.example.com/webhooks/validate-address',
                      event_type: 'fast_checkout.validate_address',
                      location_id: 'b0ebede4-5cbc-4951-977f-70329faa8769',
                    },
                    {
                      id: 'dbebe6f8-4c47-4176-a94f-576d76e1d0b6',
                      signing_key: 'swsk_0TKYlzoakBgGGVvojCiRRqInMD1ufLZn',
                      url: 'https://clothes.example.com/webhooks/validate-address',
                      event_type: 'fast_checkout.validate_address',
                      location_id: '6ebd3d2b-7a51-42e4-84f4-3c513621edd3',
                    },
                  ],
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Other'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/synchronous-webhooks',
    describeRoute({
      summary: 'Register address validation endpoint for Fast checkout',
      operationId: 'registerAddressValidationEndpoint',
      description:
        "Use this endpoint to register a URL where Revolut can send shipping address(es) from a Revolut Pay customer for validation during the [Fast checkout\nprocess](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/fast-checkout).\n\nRevolut Pay can support Fast checkout for delivering goods. Once your customer selects a shipping address, Revolut needs to validate if the merchant (or their shipping partner) delivers to the address provided. This is done by contacting the merchant's backend and asking for such validation and information.\n\nIn order for your backend to support Fast checkout, you need to:\n\n1. Register an URL to handle address validation\n1. Validate the shipping address sent to your backend\n1. Respond with a JSON object containing the result of the validation\n\nAdditionally, Revolut Pay can support multiple webhooks if you have multiple stores. For more information, see:\n  - [Manage multiple stores with Fast checkout](https://developer.revolut.com/docs/guides/merchant/optimise-checkout/fast-checkout#manage-multiple-stores-with-fast-checkout)\n  - [Merchant API: Locations](https://developer.revolut.com/docs/api/merchant#tag-locations)\n\n:::info\nTo set up a webhook for tracking order completion, failure, error, etc. events, use the [Webhooks endpoints](https://developer.revolut.com/docs/api/merchant#tag-webhooks).\n:::",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SynchronousWebhookSchema)),
              examples: {
                example_without_location: {
                  summary: 'Synchronous webhook response',
                  value: {
                    id: 'f6abc4df-eb48-417c-8e75-f7c6d7ad394f',
                    signing_key: 'swsk_y5z3LEHYZ9ndote3qegzWD6uL4t1lfp1',
                    url: 'https://backend.example.com/webhooks/validate-address',
                    event_type: 'fast_checkout.validate_address',
                  },
                },
                example_with_location: {
                  summary: 'Synchronous webhook response with location ID',
                  value: {
                    id: 'f6abc4df-eb48-417c-8e75-f7c6d7ad394f',
                    signing_key: 'swsk_y5z3LEHYZ9ndote3qegzWD6uL4t1lfp1',
                    url: 'https://backend.example.com/webhooks/validate-address',
                    event_type: 'fast_checkout.validate_address',
                    location_id: 'b0ebede4-5cbc-4951-977f-70329faa8769',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Other'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SynchronousWebhookCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/synchronous-webhooks/:synchronous_webhook_id',
    describeRoute({
      summary: 'Delete a synchronous webhook',
      operationId: 'deleteSynchronousWebhook',
      description: 'Delete a specific synchronous webhook registration, based on its ID.',
      responses: {
        '204': { description: 'Synchronous webhook deleted' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Invalid request',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Other'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          synchronous_webhook_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations',
    describeRoute({
      summary: 'Retrieve location list',
      operationId: 'retrieveLocationList',
      description:
        'Retrieve a list of locations registered for the merchant.\n\n:::note [Default behavior]\nWithout the `type` query parameter, this endpoint returns only **online** locations by default. To retrieve physical locations, you must explicitly specify `type=physical` in the query parameters.\n:::',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LocationSchema))),
              examples: { list_of_locations: { $ref: '#/components/examples/Res-Locations-List' } },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Locations'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['online', 'physical'])) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/locations',
    describeRoute({
      summary: 'Create a location',
      operationId: 'createLocation',
      description:
        'Create a `Location` object. Supports `online` and `physical` location types.\n\n:::note [Duplicate handling]\nLocation names, addresses, and geolocations must be unique across all locations. If the request duplicates an existing location, the API returns a `400` error with one of the following error codes: `duplicated_location_name`, `duplicated_location_address`, or `duplicated_location_geolocation` (physical locations).\n\nIf two identical requests are processed concurrently, one of them creates the location, and the other returns `201` with the already-created location.\n:::',
      responses: {
        '201': {
          description: 'Location created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocationSchema)),
              examples: {
                example_online_location: { $ref: '#/components/examples/Res-Location-Online' },
                example_physical_location: { $ref: '#/components/examples/Res-Location-Physical' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                duplicated_location_name: {
                  $ref: '#/components/examples/Res-Error-Duplicated-Location-Name',
                },
                duplicated_location_address: {
                  $ref: '#/components/examples/Res-Error-Duplicated-Location-Address',
                },
                duplicated_location_geolocation: {
                  $ref: '#/components/examples/Res-Error-Duplicated-Location-Geolocation',
                },
                validation_error: { $ref: '#/components/examples/Res-Error-Validation-Location' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Locations'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LocationCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/locations/:location_id',
    describeRoute({
      summary: 'Retrieve a location',
      operationId: 'retrieveLocation',
      description: 'Retrieve details of a specific location, based on its ID.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocationSchema)),
              examples: {
                example_online_location: { $ref: '#/components/examples/Res-Location-Online' },
                example_physical_location: { $ref: '#/components/examples/Res-Location-Physical' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Locations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/locations/:location_id',
    describeRoute({
      summary: 'Delete a location',
      operationId: 'deleteLocation',
      description: 'Delete a specific location, based on its ID.',
      responses: {
        '204': { description: 'Location deleted' },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'bad_request',
                message: 'Invalid request',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Locations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/locations/:location_id',
    describeRoute({
      summary: 'Update a location',
      operationId: 'updateLocation',
      description:
        'Update details of a specific location, based on its ID. \n\nOnly the fields provided in the request will be updated. Any omitted fields will retain their current values.\n\n:::note\nThe value of the location\'s `type` parameter cannot be updated. If the `type` in the request body doesn\'t match the location\'s current `type`, the request fails.\n:::\n\n:::warning [Updating physical location details]\nWhen updating a physical location, always specify `"type": "physical"` in the request body. If the `type` parameter is omitted, the request is processed as an online location update, and the physical `details` fields in the request body are silently ignored.\n:::',
      responses: {
        '200': {
          description: 'Location updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LocationSchema)),
              examples: {
                online_location: { $ref: '#/components/examples/Res-Location-Update-Online' },
                physical_location: { $ref: '#/components/examples/Res-Location-Update-Physical' },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              examples: {
                duplicated_location_name: {
                  $ref: '#/components/examples/Res-Error-Duplicated-Location-Name',
                },
                duplicated_location_address: {
                  $ref: '#/components/examples/Res-Error-Duplicated-Location-Address',
                },
                duplicated_location_geolocation: {
                  $ref: '#/components/examples/Res-Error-Duplicated-Location-Geolocation',
                },
                validation_error: { $ref: '#/components/examples/Res-Error-Validation-Location' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Locations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(LocationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/terminals',
    describeRoute({
      summary: 'Retrieve terminal list',
      operationId: 'retrieveTerminalList',
      description:
        'Retrieve a list of Revolut Terminal devices available to the merchant.\n\nThis endpoint is primarily used for push payments to Revolut Terminal integration, allowing POS systems to discover available terminals at a specific location and in the correct operation mode.\n\n:::tip\nFor push payments integration, use the `operation_mode=pos` query parameter to filter only terminals in **Pay at Counter** mode that are ready to receive payment intents.\n:::\n\n:::info\nFor more information about integration, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TerminalsResponseSchema)),
              examples: { terminals_list: { $ref: '#/components/examples/Res-Terminals-List' } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Terminals'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operation_mode: Schema.optionalKey(TerminalOperationModeSchema),
          location_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A UUID string, typically used to identify resources.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/orders/:order_id/payment-intents',
    describeRoute({
      summary: 'Create a payment intent',
      operationId: 'createPaymentIntent',
      description:
        'Create a payment intent to push a payment request to a specific Revolut Terminal device.\n\nThis endpoint is used in push payments to Revolut Terminal integration, where a POS system sends payment requests to physical terminal devices. The terminal must be in Pay at Counter mode and assigned to the same location as the order.\n\n**Requirements:**\n- Order must be created with `channel: "pos"` and include a `location_id`\n- Terminal must be online, in `pos` operation mode, and assigned to the same location\n- Amount must match the order amount\n\n**What happens next:**\n- The payment request appears on the Revolut Terminal screen\n- Customer presents their card or device to complete payment\n- You should poll the payment intent status until it reaches a final state (`completed`, `cancelled`, or `failed`)\n- When the payment intent reaches `completed` state, use the returned `payment_id` to retrieve the final payment status\n\n:::info\nFor the complete push payments flow, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::',
      responses: {
        '201': {
          description: 'Payment intent created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentIntentSchema)),
              examples: {
                payment_intent_pending: {
                  $ref: '#/components/examples/Res-Payment-Intent-Pending',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'conflict',
                message: 'The request conflicts with the current state of the resource',
                timestamp: 1721050000000,
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Payment intents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'A UUID string, typically used to identify resources.',
          }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PaymentIntentCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/payment-intents/:payment_intent_id',
    describeRoute({
      summary: 'Retrieve a payment intent',
      operationId: 'retrievePaymentIntent',
      description:
        'Retrieve the current state and details of a payment intent.\n\nThis endpoint is used to poll the payment intent status after pushing a payment request to a Revolut Terminal. You should poll this endpoint repeatedly until the payment intent reaches a final state.\n\n**Payment intent states:**\n\n| State | Description |\n|-------|-------------|\n| `pending` | Payment intent created and sent to terminal, customer has not yet started interacting |\n| `processing` | Customer is actively interacting with the terminal (e.g., inserting card, entering PIN) |\n| `completed` | Payment authorisation is complete, response includes a `payment_id` that you should use to [retrieve the final payment status](https://developer.revolut.com/docs/api/merchant#retrieve-payment-details) |\n| `cancelled` | Payment intent was cancelled (by your system or by the customer on the terminal) |\n| `failed` | Payment intent failed due to technical issues (e.g., timeout, terminal became unavailable) |\n\n:::tip [Polling strategy]\n- Poll every second while the state is `pending` or `processing`\n- Set a reasonable timeout (e.g., 60 seconds) to handle cases where the customer abandons the payment\n:::\n\n:::info\nFor the complete push payments flow, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentIntentSchema)),
              examples: {
                payment_intent_pending: {
                  $ref: '#/components/examples/Res-Payment-Intent-Pending',
                },
                payment_intent_processing: {
                  $ref: '#/components/examples/Res-Payment-Intent-Processing',
                },
                payment_intent_completed: {
                  $ref: '#/components/examples/Res-Payment-Intent-Completed',
                },
                payment_intent_cancelled: {
                  $ref: '#/components/examples/Res-Payment-Intent-Cancelled',
                },
                payment_intent_failed: { $ref: '#/components/examples/Res-Payment-Intent-Failed' },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Payment intents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_intent_id: PaymentIntentIdSchema })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/payment-intents/:payment_intent_id/cancel',
    describeRoute({
      summary: 'Cancel a payment intent',
      operationId: 'cancelPaymentIntent',
      description:
        "Cancel a payment intent while it's still in `pending` state, before the customer has completed the payment.\n\nThis is useful if the customer changes their mind or if there's an issue with the order before payment is completed.\n\n:::warning\n**Requirements:**\n- Payment intent must be in `pending` state\n- Cannot cancel payment intents that are already `completed`, `cancelled`, or `failed`\n:::\n\n:::info\nFor the complete push payments flow, see: [Push payments to Revolut Terminal](https://developer.revolut.com/docs/guides/merchant/accept-payments/in-person-payments/terminal/push-payments).\n:::",
      responses: {
        '200': {
          description: 'Payment intent cancelled',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentIntentSchema)),
              examples: {
                payment_intent_cancelled: {
                  $ref: '#/components/examples/Res-Payment-Intent-Cancelled',
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)),
              example: {
                code: 'forbidden',
                message: 'The requested operation is forbidden',
                timestamp: 1721050063886,
              },
            },
          },
        },
        '404': {
          description: 'Not Found',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '422': {
          description: 'Unprocessable entity',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
        '500': {
          description: 'Internal Server Error',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorV2Schema)) },
          },
        },
      },
      security: [{ 'Bearer-Auth': [] }],
      tags: ['Payment intents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_intent_id: PaymentIntentIdSchema })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer sk_1234567890ABCdefGHIjklMNOpqrSTUvwxYZ_1234567890-Ab_cdeFGHijkLMNopq',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
          'revolut-api-version': Schema.optionalKey(
            Schema.Literals([
              '2023-09-01',
              '2024-05-01',
              '2024-09-01',
              '2025-10-16',
              '2025-12-04',
              '2026-03-12',
              '2026-04-20',
              '2026-08-17',
              '2026-09-22',
              '2026-10-06',
            ]).annotate({ jsonSchemaExamples: ['2026-10-06'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
