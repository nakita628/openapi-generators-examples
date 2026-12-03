import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceIdSchema,
  SubscriptionCancellationSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const subscriptionCancellationsHandler = new Hono()
  .get(
    '/subscription-cancellations',
    describeRoute({
      description: 'Retrieve a list of cancellations for all subscriptions.',
      operationId: 'GetSubscriptionCancellationCollection',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionCancellationSchema).array()) },
          },
          description: 'A list of cancellations was retrieved successfully.',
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
      summary: 'Retrieve a list of cancellations',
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
    '/subscription-cancellations',
    describeRoute({
      description: 'Cancel an order or preview the cancellation parameters before that.',
      operationId: 'PostSubscriptionCancellation',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was created, the order is or will be deactivated.',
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
      summary: 'Cancel an order',
      tags: ['Orders'],
    }),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', SubscriptionCancellationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscription-cancellations/:id',
    describeRoute({
      description: 'Retrieve an order сancellation with specified identifier string.',
      operationId: 'GetSubscriptionCancellation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was retrieved successfully.',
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
      summary: 'Retrieve an order сancellation',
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
  .put(
    '/subscription-cancellations/:id',
    describeRoute({
      description: 'Cancel a subscription.',
      operationId: 'PutSubscriptionCancellation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was updated, the order is or will be deactivated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionCancellationSchema) } },
          description: 'Cancellation was created, the order is or will be deactivated.',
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
      summary: 'Cancel an order',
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
    validator('json', SubscriptionCancellationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscription-cancellations/:id',
    describeRoute({
      description: "Delete an order's cancellation. Only draft can be deleted.",
      operationId: 'DeleteSubscriptionCancellation',
      responses: {
        '204': {
          description: 'Cancellaton was deleted.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
      },
      summary: 'Delete a cancellation',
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
