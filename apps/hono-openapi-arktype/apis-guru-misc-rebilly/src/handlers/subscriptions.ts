import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvoiceSchema,
  InvoiceIssueSchema,
  OrderTimelineSchema,
  ResourceIdSchema,
  SubscriptionSchema,
  SubscriptionChangeSchema,
  SubscriptionInvoiceSchema,
  ConflictResponse,
  ForbiddenResponse,
  NotFoundResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      description: 'Retrieve a list of orders.\n',
      operationId: 'GetSubscriptionCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SubscriptionSchema).array()) } },
          description: 'A list of subscriptions was retrieved successfully.',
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
      summary: 'Retrieve a list of orders',
      tags: ['Orders'],
    }),
    validator(
      'query',
      type({
        'filter?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
        'q?': 'string',
        'expand?': 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      description:
        'Create an order. Consider using the upsert.\noperation to accomplish this task.\n',
      operationId: 'PostSubscription',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'Order was created.',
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
      summary: 'Create an order',
      tags: ['Orders'],
    }),
    validator('query', type({ 'expand?': 'string' })),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id',
    describeRoute({
      description: 'Retrieve an order with specified identifier string.\n',
      operationId: 'GetSubscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'Order was retrieved successfully.',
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
      summary: 'Retrieve an order',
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
    validator('query', type({ 'expand?': 'string' })),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:id',
    describeRoute({
      description: 'Create or update an order with predefined identifier string.\n',
      operationId: 'PutSubscription',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'Order was updated.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'Order was created.',
          headers: {
            'Rate-Limit-Limit': { $ref: '#/components/headers/Rate-Limit-Limit' },
            'Rate-Limit-Remaining': { $ref: '#/components/headers/Rate-Limit-Remaining' },
            'Rate-Limit-Reset': { $ref: '#/components/headers/Rate-Limit-Reset' },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': ValidationErrorResponse,
      },
      summary: 'Upsert an order with predefined ID',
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
    validator('query', type({ 'expand?': 'string' })),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/change-items',
    describeRoute({
      description:
        "Change an order's items or quantities and designate when and if there should be pro-rata credits given.\n",
      operationId: 'PostSubscriptionItemsChange',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(SubscriptionSchema) } },
          description: 'Order was changed.',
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
      summary: "Change an order's items",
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
    validator('json', SubscriptionChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/interim-invoice',
    describeRoute({
      description:
        "Issue an interim invoice for a subscription, typically used in conjunction. with plan changes and pro rata adjustments.\nThis process creates an invoice, adds the subscription's line items to the invoice, and issues the invoice, and applies\npayment to it if a transaction id is supplied.\n",
      operationId: 'PostSubscriptionInterimInvoice',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Invoice was created.',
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
      summary: 'Issue an interim invoice for a subscription order',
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
    validator('json', SubscriptionInvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/timeline',
    describeRoute({
      description: 'Retrieve a list of order timeline messages.\n',
      operationId: 'GetSubscriptionTimelineCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(OrderTimelineSchema).array()) } },
          description: 'A list of order timeline messages was retrieved successfully.',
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
      },
      summary: 'Retrieve a list of order timeline messages',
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
        'q?': 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/timeline',
    describeRoute({
      description: 'Create an order Timeline comment.\n',
      operationId: 'PostSubscriptionTimeline',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(OrderTimelineSchema) } },
          description: 'Order Timeline comment was created.',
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
      summary: 'Create an order Timeline comment',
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
    validator('json', OrderTimelineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/timeline/:messageId',
    describeRoute({
      description: 'Retrieve a order message with specified identifier string.\n',
      operationId: 'GetSubscriptionTimeline',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OrderTimelineSchema) } },
          description: 'Order message was retrieved successfully.',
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
      summary: 'Retrieve an Order Timeline message',
      tags: ['Orders'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:id/timeline/:messageId',
    describeRoute({
      description: 'Delete an Order Timeline message with predefined identifier string.\n',
      operationId: 'DeleteSubscriptionTimeline',
      responses: {
        '204': {
          description: 'Order Timeline message was deleted.',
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
      summary: 'Delete an Order Timeline message',
      tags: ['Orders'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:id/upcoming-invoices',
    describeRoute({
      description:
        'Retrieve an upcoming invoice from the specified subscription order.\nThe endpoint is temporary before upcoming invoices get a complete integration.\n',
      operationId: 'GetSubscriptionUpcomingInvoiceCollection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(InvoiceSchema).array()) } },
          description: 'Upcoming invoices are retrieved successfully.',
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
      summary: "Retrieve subscription order's upcoming invoice",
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
    validator('query', type({ 'expand?': 'string' })),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:id/upcoming-invoices/:invoiceId/issue',
    describeRoute({
      description: 'Issue an upcoming invoice with specified identifier string for early pay.\n',
      operationId: 'PostUpcomingInvoiceIssuance',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(InvoiceSchema) } },
          description: 'Upcoming Invoice was issued successfully.',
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
      summary: 'Issue an upcoming invoice for early pay',
      tags: ['Orders'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        invoiceId: 'string',
      }),
    ),
    validator('header', type({ 'organization-id?': ResourceIdSchema })),
    validator('json', InvoiceIssueSchema),
    (c) => { throw new Error('Not implemented') },
  )
