import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  data: z
                    .object({
                      results: z.array(SubscriberSchema).exactOptional(),
                      query: z.string().exactOptional(),
                      total: z.int().exactOptional(),
                      per_page: z.int().exactOptional(),
                      page: z.int().exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        per_page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .meta({ description: 'Number of items to return per page' }),
            z.literal('all').meta({ description: 'Return all results without pagination' }),
          ])
          .exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.enum(['name', 'status', 'created_at', 'updated_at']).exactOptional(),
        order: z.enum(['ASC', 'DESC']).exactOptional(),
        subscription_status: z.string().exactOptional(),
        list_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ data: SubscriberSchema.exactOptional() })),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('query', z.object({ id: z.string() })),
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
              schema: resolver(z.object({ data: SubscriberSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
              schema: resolver(z.object({ data: SubscriberSchema.exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
              schema: resolver(z.object({ data: z.array(BounceSchema).exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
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
            'application/json': {
              schema: resolver(z.object({ data: z.boolean().exactOptional() })),
            },
          },
        },
      },
    }),
    validator('json', SubscriberQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
