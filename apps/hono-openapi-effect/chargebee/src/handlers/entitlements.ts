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
  EntitlementSchema,
} from '../components'

export const entitlementsHandler = new Hono()
  .get(
    '/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'List entitlements',
      description:
        'Retrieves a list of all the `entitlement`s associated with the specified `feature`.\n',
      operationId: 'list_all_entitlements',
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
                        entitlement: EntitlementSchema.annotate({
                          description: 'Resource object representing entitlement',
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
          feature_id: Schema.optionalKey(
            Schema.Struct({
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
            }).annotate({ jsonSchemaExamples: ['user-licenses'], jsonSchemaDeprecated: false }),
          ),
          entity_type: Schema.optionalKey(
            Schema.Struct({
              is: Schema.optionalKey(
                Schema.Literals(['plan', 'addon', 'charge', 'plan_price', 'addon_price']).annotate({
                  description:
                    '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
                  jsonSchemaExamples: [null],
                }),
              ),
              in: Schema.optionalKey(
                Schema.Literals(['plan', 'addon', 'charge', 'plan_price', 'addon_price']).annotate({
                  description:
                    '* `plan` - Plan\n* `addon` - Addon\n* `charge` - Charge\n* `plan_price` - Plan Price\n* `addon_price` - Addon Price',
                  jsonSchemaExamples: [null],
                }),
              ),
            }).annotate({ jsonSchemaExamples: ['plan_price'], jsonSchemaDeprecated: false }),
          ),
          entity_id: Schema.optionalKey(
            Schema.Struct({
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
              jsonSchemaExamples: ['usd-professional-monthly'],
              jsonSchemaDeprecated: false,
            }),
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
    '/entitlements',
    describeRoute({
      tags: ['entitlements'],
      summary: 'Manage entitlements for a feature',
      description:
        'Create, update, or remove a set of `entitlement`s for a feature.\n\nThe behavior depends on the specified `action`. It tries to create, update, or delete `entitlement` objects. If any of the entitlement objects fail to process, the entire operation stops with an error, and no entitlements are processed. In essence, the request processes either all the provided entitlements or none of them.\n\n### Grandfathering in entitlements {#grandfathering}\n\n> **Early Access**\n>\n> Grandfathering in entitlements is in early access. Write to [eap@chargebee.com](mailto:eap@chargebee.com) to get this enabled.\n\nBy default, this operation impacts all [subscriptions](/docs/api/subscriptions) that contain the item or item price. However, if you set `apply_grandfathering` to `true`, the existing subscriptions are not impacted by the change.\n\n#### Example\n\nConsider the following example:\n\n##### On January 1st\n\n* You have a [plan price](/docs/api/item_prices/item_price-object#item_type) (`id`: `premium-monthly-usd`) entitled to a [feature](/docs/api/features) (`user_licenses`) at [value](/docs/api/features/feature-object#levels) `10`.\n* You have a subscription (`id`: `AzZjAiTl1btqS2lEj`) that contains the plan price (`premium-monthly-usd`).\n\n##### On January 2nd\n\n* Using this API operation, you change the entitlement level of the plan price `premium-monthly-usd` for the `user_licenses` feature to `value` `20`. You also set `apply_grandfathering` to `true`.\n* After the API operation completes, you [create a new subscription](/docs/api/subscriptions/create-subscription-for-items) (`id`: `6oqNGUlMd9Yn4Ui`) that contains the same plan price (`premium-monthly-usd`).\n* The existing subscription (`id`: `AzZjAiTl1btqS2lEj`) is [grandfathered in](https://en.wikipedia.org/wiki/Grandfather_clause), so it continues to be entitled to `user_licenses` at `value` `10`. The new subscription (`id`: `6oqNGUlMd9Yn4Ui`) is entitled to `user_licenses` at `value` `20`.\n\n##### On January 3rd\n\n* Using this API operation, you change the entitlement level of the plan price `premium-monthly-usd` for the `user_licenses` feature to `value` `30`. You also set `apply_grandfathering` to `false`.\n* After the API operation completes, you create another subscription (`id`: `99CRh8UgMXTq77tl`) that contains the same plan price (`premium-monthly-usd`).\n* Because grandfathering was not enabled, all three subscriptions (`AzZjAiTl1btqS2lEj`, `6oqNGUlMd9Yn4Ui`, and `99CRh8UgMXTq77tl`) are now entitled to `user_licenses` at `value` `30`.\n',
      operationId: 'upsert_or_remove_entitlements_for_a_feature',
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
                        entitlement: EntitlementSchema.annotate({
                          description: 'Resource object representing entitlement',
                        }),
                      }).annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({ jsonSchemaExamples: [null] }),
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
          action: Schema.Literals(['upsert', 'remove']).annotate({
            description:
              "The specific action to be performed for each `entitlement`\nspecified.\n\n* upsert -\n  If the `entitlement`\n  already exists for the `feature_id`\n  and `entity_id`\n  combination, the `value`\n  of the `entitlement`\n  is updated. If it doesn't exist, a new `entitlement`\n  is created.\n* remove -\n  Deletes the `entitlement`\n  for the `feature_id`\n  and `entity_id`\n  combination, if it exists.\n",
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          change_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Comments or reason for this entitlement change.\n',
              jsonSchemaExamples: [null],
              jsonSchemaDeprecated: false,
            }),
          ),
          entitlements: Schema.Struct({
            entity_id: Schema.Unknown.pipe(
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
                    Schema.makeFilter((input) => [...input].length <= 100, {
                      expected: 'a string of at most 100 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'The unique identifier of the entity being granted entitlement to a specific `feature`.  \n**Note**\nIn the case of an `upsert` `action`, if the `entitlement` resource does not already exist, Chargebee does not validate this ID to confirm its correspondence to an existing entity. The `entitlement` is created regardless.\n',
              jsonSchemaExamples: [null],
            }),
            feature_id: Schema.Unknown.pipe(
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
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                'The unique identifier of the `feature` to which the entity gains entitlement.\n',
              jsonSchemaExamples: [null],
            }),
            entity_type: Schema.optionalKey(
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
                    Schema.Literals([
                      'plan',
                      'addon',
                      'charge',
                      'plan_price',
                      'addon_price',
                    ]).annotate({
                      description:
                        'The type of the entity that holds this entitlement.\n\n* plan - Indicates that the entity is an `item` with [type](/docs/api/items/item-object#type) set to `plan`.\n* addon_price - Indicates that the entity is an `item_price` associated with an `item` with [type](/docs/api/items/item-object#type) set to `addon`.\n* charge -\n  Indicates that the entity is an `item`\n  with [type](/docs/api/items/item-object#type)\n  set to `charge`\n  .\n* addon - Indicates that the entity is an `item` with [type](/docs/api/items/item-object#type) set to `addon`.\n* plan_price - Indicates that the entity is an `item_price` associated with an `item` of [type](/docs/api/items/item-object#type) `plan`.\n',
                      jsonSchemaExamples: [null],
                      jsonSchemaDeprecated: false,
                    }),
                  ),
                ),
              ).annotate({ jsonSchemaExamples: [null] }),
            ),
            value: Schema.optionalKey(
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
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                  ),
                ),
              ).annotate({
                description:
                  'The level of entitlement that the entity has towards the feature. The possible values depend on the value of `feature.type`\n:\n\n* When `feature.type` is `quantity` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any one of `feature.levels[value][]`.\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any one of `feature.levels[value][]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `range` and:\n\n* If `feature.levels[is_unlimited]` is not `true` for any one of `feature.levels[]`, then the value can be any whole number between `levels[value][0]` and `levels[value][1]` (inclusive).\n\n* If `feature.levels[is_unlimited]` is `true` for one of the `feature.levels[]`, then the value can be:\n\n  * any whole number equal to or greater than `levels[value][0]`\n  * or it can be `unlimited` (case-insensitive), indicating unlimited entitlement.\n* When `type` is `custom`, then the value can be any one of `feature.levels[value][]`.\n\n* When `type` is `switch`, then the value is set as `available` or `true`.\n\n',
                jsonSchemaExamples: [null],
              }),
            ),
            apply_grandfathering: Schema.Unknown.pipe(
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
                    .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
                ),
              ),
            ).annotate({
              description:
                '**Early Access**\n\n[Grandfathering support](/docs/api/entitlements) for entitlements is in early access. Write to [eap@chargebee.com](mailto:eap@chargebee.com) to get this enabled.\n\nDetermines whether to [grandfather in](/docs/api/entitlements) existing subscriptions affected by this entitlement.\n\n* `true`: Existing subscriptions that contain this entity as one of the [subscription items](/docs/api/subscriptions/subscription-object#subscription_items), are not mapped to this value of the entitlement; their currently mapped value for this entitlement are retained. New subscriptions created in the future that contain this entity, or existing subscriptions updated in the future to include this entity, are mapped to this value of the entitlement.\n* `false`: All subscriptions that contain this entity are mapped to this version of the entitlement.\n',
              jsonSchemaExamples: [null],
            }),
          }).annotate({
            description: 'Parameters for entitlements\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
