import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CouponRedemptionSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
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

export const couponsRedemptionsHandler = new Hono()
  .get(
    '/coupons-redemptions',
    describeRoute({
      operationId: 'GetCouponRedemptionCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CouponRedemptionSchema))),
            },
          },
          description: 'Coupons redemptions were retrieved successfully.',
          headers: {
            'Pagination-Limit': { $ref: '#/components/headers/Pagination-Limit' },
            'Pagination-Offset': { $ref: '#/components/headers/Pagination-Offset' },
            'Pagination-Total': { $ref: '#/components/headers/Pagination-Total' },
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      summary: 'Retrieve a list of coupon redemptions',
      tags: ['Coupons'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          filter: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          sort: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupons-redemptions',
    describeRoute({
      description: 'Redeem a coupon.\n',
      operationId: 'PostCouponRedemption',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CouponRedemptionSchema)) },
          },
          description: 'Coupon was redeemed.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Redeem a coupon',
      tags: ['Coupons'],
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    validator('json', toStandardSchemaV1(CouponRedemptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/coupons-redemptions/:id',
    describeRoute({
      operationId: 'GetCouponRedemption',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CouponRedemptionSchema)) },
          },
          description: 'Retrieve a coupon redemption with specified identifier string.',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve a coupon redemption with specified identifier string',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupons-redemptions/:id/cancel',
    describeRoute({
      operationId: 'PostCouponRedemptionCancellation',
      responses: {
        '201': { description: 'Cancel a coupon redemption.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Cancel a coupon redemption',
      tags: ['Coupons'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
