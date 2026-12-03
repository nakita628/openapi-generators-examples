import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PatchRequestSchema,
  PlanRequestPOSTSchema,
  SubscriptionActivateRequestSchema,
  SubscriptionCancelRequestSchema,
  SubscriptionCaptureRequestSchema,
  SubscriptionRequestPostSchema,
  SubscriptionReviseRequestSchema,
  SubscriptionSuspendRequestSchema,
  UpdatePricingSchemesListRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/billing/plans',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          product_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 6, {
                expected: 'a string of at least 6 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ),
          ),
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(100000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          total_required: Schema.String.check(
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
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('return=minimal')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('return=minimal')),
          ),
          'paypal-request-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PlanRequestPOSTSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/plans/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/plans/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/deactivate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/plans/:id/update-pricing-schemes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdatePricingSchemesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefer: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('return=minimal')),
          ),
          'paypal-request-id': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionRequestPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/billing/subscriptions/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/revise',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionReviseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/suspend',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionSuspendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionCancelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/activate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionActivateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/billing/subscriptions/:id/capture',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'paypal-request-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionCaptureRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/subscriptions/:id/transactions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_time: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^[0-9]{4}-(0[1-9]|1[0-2])-(0[1-9]|[1-2][0-9]|3[0-1])[T,t]([0-1][0-9]|2[0-3]):[0-5][0-9]:([0-5][0-9]|60)([.][0-9]+)?([Zz]|[+-][0-9]{2}:[0-9]{2})$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
