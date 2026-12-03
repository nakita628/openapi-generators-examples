import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainVerifyPaymentMethodSchema,
} from '../components'

export const checkoutDomainsHandler = new Hono()
  .get(
    '/checkout-domains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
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
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(200))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          domain: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id[DESC]'))),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CheckoutDomainApprovalStatusQuerySchema)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'skip-count': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checkout-domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checkout-domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checkout-domains/:domain_id/verify-payment-method',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CheckoutDomainVerifyPaymentMethodSchema)),
    (c) => { throw new Error('Not implemented') },
  )
