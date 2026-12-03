import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  SubscriberDataSchema,
  SubscriberSchema,
  NewSubscriberSchema,
  UpdateSubscriberSchema,
  SubscriberQueryRequestSchema,
  BounceSchema,
} from '../components'

export const subscribersHandler = new Hono()
  .get(
    '/subscribers',
    describeRoute({
      tags: ['Subscribers'],
      description: 'returns all subscribers.',
      operationId: 'getSubscribers',
      responses: {
        '200': {
          description: 'subscribers list',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'data?': type({
                    'results?': type(SubscriberSchema).array(),
                    'query?': 'string',
                    'total?': 'number.integer',
                    'per_page?': 'number.integer',
                    'page?': 'number.integer',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'per_page?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Number of items to return per page'),
            type("'all'").describe('Return all results without pagination'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'query?': 'string',
        'order_by?': "'name' | 'status' | 'created_at' | 'updated_at'",
        'order?': "'ASC' | 'DESC'",
        'subscription_status?': 'string',
        'list_id?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscribers',
    describeRoute({
      description: 'handles creation of new subscriber',
      operationId: 'createSubscriber',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'subscriber object',
          content: {
            'application/json': { schema: resolver(type({ 'data?': SubscriberSchema })) },
          },
        },
      },
    }),
    validator('json', NewSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscribers',
    describeRoute({
      description: 'handles subscribers deletion',
      operationId: 'deleteSubscriberByList',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('query', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscribers/:id',
    describeRoute({
      description: 'handles the retrieval of a single subscriber by ID.',
      operationId: 'getSubscriberById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'gets a single subscriber.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': SubscriberSchema })) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/:id',
    describeRoute({
      description: 'modify subscriber data',
      operationId: 'updateSubscriberById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'returns updated subscriber.',
          content: {
            'application/json': { schema: resolver(type({ 'data?': SubscriberSchema })) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', UpdateSubscriberSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscribers/:id',
    describeRoute({
      description: 'handles subscriber deletion based on id',
      operationId: 'deleteSubscriberById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/lists',
    describeRoute({
      description: 'handles bulk addition or removal of subscribers',
      operationId: 'manageSubscriberLists',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/lists/:id',
    describeRoute({
      description: 'handles bulk addition or removal of subscribers for a specified list id',
      operationId: 'manageSubscriberListById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/blocklist',
    describeRoute({
      description: 'handles blocklisting of subscriber list',
      operationId: 'manageBlocklistBySubscriberList',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/:id/blocklist',
    describeRoute({
      description: 'handles the blocklisting of one or more subscribers.',
      operationId: 'manageBlocklistSubscribersById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscribers/:id/export',
    describeRoute({
      description: "retrieves a subscriber's profile",
      operationId: 'exportSubscriberDataByID',
      tags: ['Subscribers'],
      responses: {
        '200': {
          headers: {
            'Cache-Control': { schema: { type: 'string' } },
            'Content-Disposition': {
              schema: { type: 'string', example: 'attachment; filename="data.json"' },
            },
          },
          description: 'subscriber data object',
          content: { 'application/json': { schema: resolver(SubscriberDataSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscribers/:id/bounces',
    describeRoute({
      description: "retrieves a subscriber's bounce records",
      operationId: 'getSubscriberBouncesById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'list of bounce records of a subscriber',
          content: {
            'application/json': { schema: resolver(type({ 'data?': type(BounceSchema).array() })) },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscribers/:id/bounces',
    describeRoute({
      description: "deletes a subscriber's bounce records",
      operationId: 'deleteSubscriberBouncesById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscribers/:id/optin',
    describeRoute({
      description: 'sends an optin confirmation e-mail to a subscriber.',
      operationId: 'subscriberSendOptinById',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscribers/query/delete',
    describeRoute({
      description: 'bulk deletes based on an arbitrary SQL expression.',
      operationId: 'deleteSubscriberByQuery',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/query/blocklist',
    describeRoute({
      description: 'bulk blocklists subscribers based on an arbitrary SQL expression.',
      operationId: 'blocklistSubscribersQuery',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscribers/query/lists',
    describeRoute({
      description:
        'bulk adds/removes/unsubscribes subscribers from one or more lists based on an arbitrary SQL expression.',
      operationId: 'manageSubscriberListsByQuery',
      tags: ['Subscribers'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ 'data?': 'boolean' })) } },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
