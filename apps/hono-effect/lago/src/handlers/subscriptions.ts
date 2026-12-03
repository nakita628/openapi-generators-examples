import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EntitlementUpdateInputSchema,
  ChargeFilterCreateInputSchema,
  ChargeFilterUpdateInputSchema,
  SubscriptionCreateInputSchema,
  SubscriptionUpdateInputSchema,
  LifetimeUsageInputSchema,
  AlertCreateInputSchema,
  AlertBatchCreateInputSchema,
  AlertUpdateInputSchema,
  SubscriptionChargeOverrideSchema,
  SubscriptionFixedChargeOverrideSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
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
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my_sub_1234567890'] }),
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
                  Schema.Literals(['active', 'canceled', 'incomplete', 'pending', 'terminated']),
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
  .post(
    '/subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'terminated', 'pending', 'canceled', 'incomplete'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['active', 'pending'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ).annotate({ jsonSchemaExamples: ['incomplete'] }),
          on_termination_credit_note: Schema.optionalKey(
            Schema.Literals(['credit', 'refund', 'offset', 'skip']).annotate({
              jsonSchemaExamples: ['credit'],
            }),
          ),
          on_termination_invoice: Schema.optionalKey(
            Schema.Literals(['generate', 'skip']).annotate({ jsonSchemaExamples: ['generate'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LifetimeUsageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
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
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([AlertCreateInputSchema, AlertBatchCreateInputSchema]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage_threshold_alert'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage_threshold_alert'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AlertUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          code: Schema.String.annotate({ jsonSchemaExamples: ['storage_threshold_alert'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntitlementUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({
            jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
          }),
          feature_code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          privilege_code: Schema.String.annotate({ jsonSchemaExamples: ['max_admins'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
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
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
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
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionChargeOverrideSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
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
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChargeFilterCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ChargeFilterUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          charge_code: Schema.String.annotate({ jsonSchemaExamples: ['api_requests_charge'] }),
          filter_id: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          external_id: Schema.String.annotate({ jsonSchemaExamples: ['sub_1234567890'] }),
          fixed_charge_code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee_charge'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscription_status: Schema.Literals([
            'pending',
            'active',
            'terminated',
            'canceled',
            'incomplete',
          ])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('active')))
            .annotate({ jsonSchemaExamples: ['active'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionFixedChargeOverrideSchema)),
    (c) => { throw new Error('Not implemented') },
  )
