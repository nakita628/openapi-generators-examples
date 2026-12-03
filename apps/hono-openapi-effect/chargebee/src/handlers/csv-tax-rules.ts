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
  CsvTaxRuleSchema,
} from '../components'

export const csvTaxRulesHandler = new Hono().post(
  '/csv_tax_rules',
  describeRoute({
    tags: ['csv_tax_rules'],
    summary: 'Taxes Csv import',
    operationId: 'taxes_csv_import',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  csv_tax_rule: CsvTaxRuleSchema.annotate({
                    description: 'Resource object representing csv_tax_rule',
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
        tax_profile_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        country: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        state: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('*')))
          .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        zip_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        zip_code_start: Schema.optionalKey(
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
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        zip_code_end: Schema.optionalKey(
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
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax1_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax1_rate: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax1_juris_type: Schema.optionalKey(
          Schema.Literals([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ]).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax1_juris_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax1_juris_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax2_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax2_rate: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax2_juris_type: Schema.optionalKey(
          Schema.Literals([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ]).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax2_juris_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax2_juris_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax3_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax3_rate: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax3_juris_type: Schema.optionalKey(
          Schema.Literals([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ]).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax3_juris_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax3_juris_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax4_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax4_rate: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100))
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax4_juris_type: Schema.optionalKey(
          Schema.Literals([
            'country',
            'federal',
            'state',
            'county',
            'city',
            'special',
            'unincorporated',
            'other',
          ]).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax4_juris_name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        tax4_juris_code: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        service_type: Schema.optionalKey(
          Schema.Literals(['digital', 'other', 'not_applicable']).annotate({
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
        ),
        time_zone: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4, {
              expected: 'a string of at most 4 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        valid_from: Schema.optionalKey(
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
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        valid_till: Schema.optionalKey(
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
            .annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        ),
        overwrite: Schema.String.check(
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
      }).annotate({ jsonSchemaExamples: [null] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
