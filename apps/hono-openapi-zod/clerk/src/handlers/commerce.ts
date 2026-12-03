import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  AuthorizationInvalidResponse,
  CommercePlanListResponse,
  CommerceSubscriptionItemListResponse,
  CommerceSubscriptionItemResponse,
} from '../components'

export const commerceHandler = new Hono()
  .get(
    '/commerce/plans',
    describeRoute({
      operationId: 'GetCommercePlanList',
      tags: ['Commerce'],
      summary: 'List all commerce plans',
      description:
        'Returns a list of all commerce plans for the instance. The plans are returned sorted by creation date,\nwith the newest plans appearing first. This includes both free and paid plans. Pagination is supported.',
      responses: {
        '200': CommercePlanListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        payer_type: z.enum(['user', 'org']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/commerce/subscription_items',
    describeRoute({
      operationId: 'GetCommerceSubscriptionItemList',
      tags: ['Commerce'],
      summary: 'List all subscription items',
      description:
        'Returns a list of all subscription items for the instance. The subscription items are returned sorted by creation date,\nwith the newest appearing first. This includes subscriptions for both users and organizations. Pagination is supported.',
      responses: {
        '200': CommerceSubscriptionItemListResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z.enum(['active', 'ended', 'past_due', 'upcoming', 'free_trial']).exactOptional(),
        payer_type: z.enum(['user', 'org']).exactOptional(),
        plan_id: z.string().exactOptional(),
        include_free: z.stringbool().default(false).exactOptional(),
        query: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        organization_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/commerce/subscription_items/:subscription_item_id',
    describeRoute({
      operationId: 'CancelCommerceSubscriptionItem',
      tags: ['Commerce'],
      summary: 'Cancel a subscription item',
      description:
        'Cancel a specific subscription item. The subscription item can be canceled immediately or at the end of the current billing period.',
      responses: {
        '200': CommerceSubscriptionItemResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', z.object({ subscription_item_id: z.string() })),
    validator('query', z.object({ end_now: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
