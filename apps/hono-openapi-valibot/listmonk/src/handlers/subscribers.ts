import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    data: v.partial(
                      v.object({
                        results: v.array(SubscriberSchema),
                        query: v.string(),
                        total: v.pipe(v.number(), v.integer()),
                        per_page: v.pipe(v.number(), v.integer()),
                        page: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          per_page: v.union([
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              v.description('Number of items to return per page'),
            ),
            v.pipe(v.literal('all'), v.description('Return all results without pagination')),
          ]),
          query: v.string(),
          order_by: v.picklist(['name', 'status', 'created_at', 'updated_at']),
          order: v.picklist(['ASC', 'DESC']),
          subscription_status: v.string(),
          list_id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: SubscriberSchema }))),
            },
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator('query', v.object({ id: v.string() })),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: SubscriberSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: SubscriberSchema }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
            'application/json': {
              schema: resolver(v.partial(v.object({ data: v.array(BounceSchema) }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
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
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ data: v.boolean() }))) },
          },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
