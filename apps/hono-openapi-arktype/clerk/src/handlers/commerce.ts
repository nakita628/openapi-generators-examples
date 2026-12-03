import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'payer_type?': "'user' | 'org'",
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
      type({
        'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'status?': "'active' | 'ended' | 'past_due' | 'upcoming' | 'free_trial'",
        'payer_type?': "'user' | 'org'",
        'plan_id?': 'string',
        'include_free?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'query?': 'string',
        'user_id?': 'string',
        'organization_id?': 'string',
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
    validator('param', type({ subscription_item_id: 'string' })),
    validator(
      'query',
      type({
        'end_now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
