import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceIdSchema,
  SubscriptionReactivationSchema,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const subscriptionReactivationsHandler = new Hono()
  .get(
    '/subscription-reactivations',
    describeRoute({
      description: 'Retrieve a list of reactivations for all subscriptions.',
      operationId: 'GetSubscriptionReactivationCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionReactivationSchema).array()) },
          },
          description: 'A list of reactivations was retrieved successfully.',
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
      summary: 'Retrieve a list of reactivations',
      tags: ['Orders'],
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscription-reactivations',
    describeRoute({
      description: 'Reactivate a subscription.',
      operationId: 'PostSubscriptionReactivation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionReactivationSchema) } },
          description:
            'Reactivation was created, the order is active and won\'t be. deactivated.\nIf there was a cancellation with status "confirmed", it is revoked.\n',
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
      summary: 'Reactivate an order',
      tags: ['Orders'],
    }),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', SubscriptionReactivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription-reactivations/:id',
    describeRoute({
      description: 'Retrieve an order reactivation with specified identifier string.',
      operationId: 'GetSubscriptionReactivation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionReactivationSchema) } },
          description: 'Reactivation was retrieved successfully.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
      summary: 'Retrieve an order reactivation',
      tags: ['Orders'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
