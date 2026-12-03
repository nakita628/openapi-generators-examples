import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  CouponsPaginatedSchema,
  CouponCreateInputSchema,
  CouponSchema,
  CouponUpdateInputSchema,
  UnauthorizedResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
  NotAllowedResponse,
} from '../components'

export const couponsHandler = new Hono()
  .get(
    '/coupons',
    describeRoute({
      tags: ['coupons'],
      summary: 'List all coupons',
      description: 'This endpoint is used to list all existing coupons.',
      operationId: 'findAllCoupons',
      responses: {
        '200': {
          description: 'Coupons',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CouponsPaginatedSchema)),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupons',
    describeRoute({
      tags: ['coupons'],
      summary: 'Create a coupon',
      description:
        'This endpoint is used to create a coupon that can be then attached to a customer to create a discount.',
      operationId: 'createCoupon',
      responses: {
        '200': {
          description: 'Coupon created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CouponSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(CouponCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/coupons/:code',
    describeRoute({
      tags: ['coupons'],
      summary: 'Retrieve a coupon',
      description: 'This endpoint is used to retrieve a specific coupon.',
      operationId: 'findCoupon',
      responses: {
        '200': {
          description: 'Coupon',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CouponSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup_deal'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/coupons/:code',
    describeRoute({
      tags: ['coupons'],
      summary: 'Update a coupon',
      description:
        'This endpoint is used to update a coupon that can be then attached to a customer to create a discount.\n\nOnce the coupon has been applied to at least one customer, only `name`, `description`, `expiration` and `expiration_at` are updated. The other fields in the payload are ignored.',
      operationId: 'updateCoupon',
      responses: {
        '200': {
          description: 'Coupon updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CouponSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup_deal'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CouponUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/coupons/:code',
    describeRoute({
      tags: ['coupons'],
      summary: 'Delete a coupon',
      description: 'This endpoint is used to delete a coupon.',
      operationId: 'destroyCoupon',
      responses: {
        '200': {
          description: 'Coupon deleted',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CouponSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['startup_deal'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
