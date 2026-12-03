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
  GatewayWebhookLogSchema,
} from '../components'

export const gatewayWebhookLogsHandler = new Hono()
  .get(
    '/gateway_webhook_logs/:gateway-webhook-log-webhook-id',
    describeRoute({
      tags: ['gateway_webhook_logs'],
      summary: 'Retrieve a gateway webhook log',
      operationId: 'retrieve_a_gateway_webhook_log',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    gateway_webhook_log: GatewayWebhookLogSchema.annotate({
                      description: 'Resource object representing gateway_webhook_log',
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ 'gateway-webhook-log-webhook-id': Schema.String })),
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
  .get(
    '/gateway_webhook_logs',
    describeRoute({
      tags: ['gateway_webhook_logs'],
      summary: 'List gateway webhook logs',
      operationId: 'list_gateway_webhook_logs',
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
                        gateway_webhook_log: GatewayWebhookLogSchema.annotate({
                          description: 'Resource object representing gateway_webhook_log',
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
                          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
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
            .annotate({ description: 'The number of resources to be returned.' }),
          offset: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
            }),
          ),
          webhook_id: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description: 'Unique identifier for the webhook log in OpenSearch.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          gateway: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description: 'Payment gateway that sent the webhook.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          status_code: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description: 'HTTP status code returned in the webhook response.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          method: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description: 'HTTP method of the incoming webhook request.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          url: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description: 'URL from which the webhook request was received.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          id_at_gateway: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Gateway transaction reference from webhook metadata (e.g. Adyen originalReference or pspReference) for linking to transactions.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          customer_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Customer handle resolved from the matched transaction or payment intent for UI deep links.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          invoice_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description: 'Invoice number from the matched transaction when available.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          transaction_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Chargebee transaction external_id resolved from id_at_gateway for UI deep links.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          payment_method_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Payment method external id from the matched transaction when available.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          gateway_credential_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Gateway credential external id from the matched transaction or payment intent.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          payment_attempt_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Payment attempt token or id resolved from id_at_gateway when no transaction match.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          payment_intent_handle: Schema.optionalKey(
            Schema.Struct({
              not_in: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\[(.*)(,.*)*\]$/)).annotate({
                  jsonSchemaExamples: [null],
                }),
              ),
              is_not: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ jsonSchemaExamples: [null] }),
              ),
              is: Schema.optionalKey(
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
            }).annotate({
              description:
                'Payment intent external id from the matched payment attempt when available.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          received_at: Schema.optionalKey(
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
            }).annotate({
              description: 'Timestamp when the webhook was received.',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              asc: Schema.optionalKey(
                Schema.Literal('received_at').annotate({ jsonSchemaExamples: [null] }),
              ),
              desc: Schema.optionalKey(
                Schema.Literal('received_at').annotate({ jsonSchemaExamples: [null] }),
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
