import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CurrencySchema,
  CountrySchema,
  CustomerCreateInputSchema,
  CustomerWalletCreateInputSchema,
  WalletUpdateInputSchema,
  WalletMetadataResponseSchema,
  WalletAlertCreateInputSchema,
  WalletAlertBatchCreateInputSchema,
  WalletAlertUpdateInputSchema,
} from '../components'

export const customersHandler = new Hono()
  .get(
    '/customers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          'account_type[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['customer', 'partner']))),
            ).annotate({ jsonSchemaExamples: [['customer', 'partner']] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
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
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
          search_term: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['John Doe'] }),
          ),
          'countries[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CountrySchema)),
            ).annotate({ jsonSchemaExamples: [['US', 'FR']] }),
          ),
          'states[]': Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: [['CA', 'Paris']] }),
          ),
          'zipcodes[]': Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: [['10115', '75001']] }),
          ),
          'currencies[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CurrencySchema)),
            ).annotate({ jsonSchemaExamples: [['USD', 'EUR']] }),
          ),
          has_tax_identification_number: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          'metadata[key]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['value'] }),
          ),
          customer_type: Schema.optionalKey(
            Schema.Literals(['company', 'individual']).annotate({
              jsonSchemaExamples: ['company'],
            }),
          ),
          has_customer_type: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers',
    sValidator('json', Schema.toStandardSchemaV1(CustomerCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/applied_coupons',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'terminated']).annotate({ jsonSchemaExamples: ['active'] }),
          ),
          'coupon_code[]': Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/applied_coupons/:applied_coupon_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          applied_coupon_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/credit_notes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          issuing_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-07-08'] }),
          ),
          issuing_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          reason: Schema.optionalKey(
            Schema.Literals([
              'product_unsatisfactory',
              'order_change',
              'order_cancellation',
              'fraudulent_charge',
              'duplicated_charge',
              'other',
            ]),
          ),
          credit_status: Schema.optionalKey(Schema.Literals(['available', 'consumed', 'voided'])),
          refund_status: Schema.optionalKey(Schema.Literals(['pending', 'succeeded', 'failed'])),
          invoice_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['INV-001-002'] }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
          ),
          amount_from: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [9000] }),
          ),
          amount_to: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [100000] }),
          ),
          'types[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['credit', 'refund', 'offset']))),
            ).annotate({ jsonSchemaExamples: [['credit', 'refund']] }),
          ),
          self_billed: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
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
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          amount_from: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [9000] }),
          ),
          amount_to: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [100000] }),
          ),
          issuing_date_from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-07-08'] }),
          ),
          issuing_date_to: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-08-09'] }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['draft', 'finalized', 'failed', 'pending', 'voided']),
          ),
          'statuses[]': Schema.optionalKey(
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
                  Schema.Literals(['draft', 'finalized', 'failed', 'pending', 'voided']),
                ),
              ),
            ),
          ),
          payment_status: Schema.optionalKey(Schema.Literals(['pending', 'failed', 'succeeded'])),
          'payment_statuses[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['pending', 'failed', 'succeeded']))),
            ),
          ),
          payment_overdue: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          search_term: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane'] })),
          payment_dispute_lost: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          invoice_type: Schema.optionalKey(
            Schema.Literals([
              'subscription',
              'add_on',
              'credit',
              'one_off',
              'advance_charges',
              'progressive_billing',
            ]),
          ),
          self_billed: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          partially_paid: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          'settlements[]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['payment', 'credit_note']))),
            ).annotate({ jsonSchemaExamples: [['payment', 'credit_note']] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: [['acme_corp', 'foo_bar']] }),
          ),
          'metadata[key]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['someValue'] }),
          ),
          purchase_order_number: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          invoice_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_requests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          payment_status: Schema.optionalKey(
            Schema.Literals(['pending', 'failed', 'succeeded']).annotate({
              jsonSchemaExamples: ['pending'],
            }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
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
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/portal_url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['subscription_premium'] }),
          ),
          plan_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['premium'] }),
          ),
          overridden: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [true] }),
          ),
          'status[]': Schema.optionalKey(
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
                  Schema.Literals(['pending', 'canceled', 'terminated', 'active', 'incomplete']),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [['active', 'pending']] }),
          ),
          'billing_entity_codes[]': Schema.optionalKey(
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
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          'billing_entity_codes[]': Schema.optionalKey(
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
            ).annotate({
              jsonSchemaExamples: [['billing_entity_code_1', 'billing_entity_code_2']],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CustomerWalletCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletMetadataResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletMetadataResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/metadata/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          key: Schema.String.annotate({ jsonSchemaExamples: ['external_id'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([WalletAlertCreateInputSchema, WalletAlertBatchCreateInputSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['balance_threshold_alert'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['balance_threshold_alert'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletAlertUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/wallets/:wallet_code/alerts/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          wallet_code: Schema.String.annotate({ jsonSchemaExamples: ['wallet-code'] }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['balance_threshold_alert'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/current_usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          apply_taxes: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [true] }),
          charge_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          group: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ cloud: 'aws' }],
            }),
          ),
          filter_by_charge_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          filter_by_charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          filter_by_group: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ cloud: 'aws' }],
            }),
          ),
          full_usage: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [true] }),
          filter_by_presentation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["engineering", "operations"]'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/projected_usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          apply_taxes: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [true] }),
          charge_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
            }),
          ),
          charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['storage'] }),
          ),
          group: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              jsonSchemaExamples: [{ cloud: 'aws' }],
            }),
          ),
          filter_by_presentation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['["engineering", "operations"]'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/past_usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cpu'] }),
          ),
          periods_count: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [5] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/attributed_usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_subscription_id: Schema.String.annotate({
            jsonSchemaExamples: ['sub_1234567890'],
          }),
          group_by: Schema.String.annotate({ jsonSchemaExamples: ['team'] }),
          filters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.String,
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
              ]),
            ).annotate({ jsonSchemaExamples: [{ department: 'rnd' }] }),
          ),
          from_datetime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-04-01T00:00:00Z'] }),
          ),
          to_datetime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-04-30T23:59:59Z'] }),
          ),
          'charge_codes[]': Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: [['tokens']] }),
          ),
          split_charge_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tokens'] }),
          ),
          split_filters_offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(20000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [10] }),
          search_term: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['eng'] }),
          ),
          basis: Schema.Literals(['units', 'amount'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('units')))
            .annotate({ jsonSchemaExamples: ['amount'] }),
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/customers/:external_customer_id/checkout_url',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/customers/:external_customer_id/payment_methods',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .annotate({ jsonSchemaExamples: [20] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/customers/:external_customer_id/payment_methods/:lago_id/set_as_default',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/customers/:external_customer_id/payment_methods/:lago_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lago_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          external_customer_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
