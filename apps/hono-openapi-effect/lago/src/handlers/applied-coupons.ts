import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AppliedCouponsPaginatedSchema,
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  UnauthorizedResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
} from '../components'

export const appliedCouponsHandler = new Hono()
  .get(
    '/applied_coupons',
    describeRoute({
      tags: ['coupons'],
      summary: 'List all applied coupons',
      description:
        'This endpoint is used to list all applied coupons. You can filter by coupon status and by customer.',
      operationId: 'findAllAppliedCoupons',
      responses: {
        '200': {
          description: 'Applied Coupons',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppliedCouponsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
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
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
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
  .post(
    '/applied_coupons',
    describeRoute({
      tags: ['coupons'],
      summary: 'Apply a coupon to a customer',
      description:
        'This endpoint is used to apply a specific coupon to a customer, before or during a subscription.',
      operationId: 'applyCoupon',
      responses: {
        '200': {
          description: 'Coupon applied',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppliedCouponSchema)),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AppliedCouponInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
