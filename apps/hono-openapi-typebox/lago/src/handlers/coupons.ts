import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            'application/json': { schema: resolver(toStandardSchemaV1(CouponsPaginatedSchema)) },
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CouponSchema)) } },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
        '405': NotAllowedResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', toStandardSchemaV1(CouponCreateInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CouponSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['startup_deal'] }) })),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CouponSchema)) } },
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
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['startup_deal'] }) })),
    ),
    validator('json', toStandardSchemaV1(CouponUpdateInputSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CouponSchema)) } },
        },
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ code: Type.String({ examples: ['startup_deal'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
