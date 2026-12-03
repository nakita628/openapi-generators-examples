import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(AppliedCouponsPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union([Type.Literal('active'), Type.Literal('terminated')], {
              examples: ['active'],
            }),
          ),
          external_customer_id: Type.Optional(
            Type.String({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          'coupon_code[]': Type.Optional(
            Type.Array(Type.String(), { examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AppliedCouponSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(AppliedCouponInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
