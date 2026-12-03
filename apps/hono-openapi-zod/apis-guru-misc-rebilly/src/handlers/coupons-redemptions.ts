import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CouponRedemptionSchema,
  ResourceIdSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const couponsRedemptionsHandler = new Hono()
  .get(
    '/coupons-redemptions',
    describeRoute({
      operationId: 'GetCouponRedemptionCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CouponRedemptionSchema)) } },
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        q: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/coupons-redemptions',
    describeRoute({
      description: 'Redeem a coupon.\n',
      operationId: 'PostCouponRedemption',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CouponRedemptionSchema) } },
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
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    validator('json', CouponRedemptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/coupons-redemptions/:id',
    describeRoute({
      operationId: 'GetCouponRedemption',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CouponRedemptionSchema) } },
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
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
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
      z.object({
        id: z
          .string()
          .regex(/^[@~\-\.\w]+$/)
          .max(50),
      }),
    ),
    validator('header', z.object({ 'organization-id': ResourceIdSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
