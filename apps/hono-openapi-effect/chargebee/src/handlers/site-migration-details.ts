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
  SiteMigrationDetailSchema,
} from '../components'

export const siteMigrationDetailsHandler = new Hono().get(
  '/site_migration_details',
  describeRoute({
    tags: ['site_migration_details'],
    summary: 'List site migration details',
    description: 'This endpoint lists the site migration details.\n',
    operationId: 'list_site_migration_details',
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
                      site_migration_detail: SiteMigrationDetailSchema.annotate({
                        description: 'Resource object representing site_migration_detail',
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
        entity_id_at_other_site: Schema.optionalKey(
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
        other_site_name: Schema.optionalKey(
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
          }).annotate({ jsonSchemaExamples: ['acme-test'], jsonSchemaDeprecated: false }),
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
          }).annotate({ jsonSchemaExamples: ['8axqwer7as'], jsonSchemaDeprecated: false }),
        ),
        entity_type: Schema.optionalKey(
          Schema.Struct({
            is: Schema.optionalKey(
              Schema.Literals([
                'customer',
                'subscription',
                'invoice',
                'credit_note',
                'transaction',
                'order',
              ]).annotate({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                jsonSchemaExamples: [null],
              }),
            ),
            is_not: Schema.optionalKey(
              Schema.Literals([
                'customer',
                'subscription',
                'invoice',
                'credit_note',
                'transaction',
                'order',
              ]).annotate({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                jsonSchemaExamples: [null],
              }),
            ),
            in: Schema.optionalKey(
              Schema.Literals([
                'customer',
                'subscription',
                'invoice',
                'credit_note',
                'transaction',
                'order',
              ]).annotate({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                jsonSchemaExamples: [null],
              }),
            ),
            not_in: Schema.optionalKey(
              Schema.Literals([
                'customer',
                'subscription',
                'invoice',
                'credit_note',
                'transaction',
                'order',
              ]).annotate({
                description:
                  '* `customer` - Entity that represents a customer\n* `subscription` - Entity that represents a subscription of a customer\n* `invoice` - Invoice\n* `credit_note` - Credit note\n* `transaction` - Entity that represents a transaction.\n* `order` - Entity that represents an order',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({ jsonSchemaExamples: ['customer'], jsonSchemaDeprecated: false }),
        ),
        status: Schema.optionalKey(
          Schema.Struct({
            is: Schema.optionalKey(
              Schema.Literals(['moved_in', 'moved_out', 'moving_out']).annotate({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                jsonSchemaExamples: [null],
              }),
            ),
            is_not: Schema.optionalKey(
              Schema.Literals(['moved_in', 'moved_out', 'moving_out']).annotate({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                jsonSchemaExamples: [null],
              }),
            ),
            in: Schema.optionalKey(
              Schema.Literals(['moved_in', 'moved_out', 'moving_out']).annotate({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                jsonSchemaExamples: [null],
              }),
            ),
            not_in: Schema.optionalKey(
              Schema.Literals(['moved_in', 'moved_out', 'moving_out']).annotate({
                description:
                  '* `moved_in` - Moved in from another cb site\n* `moved_out` - Moved out from one cb site to another\n* `moving_out` - Moving out from one cb site to another',
                jsonSchemaExamples: [null],
              }),
            ),
          }).annotate({ jsonSchemaExamples: ['MOVED_OUT'], jsonSchemaDeprecated: false }),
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
