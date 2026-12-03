import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateBroadcastOptionsSchema,
  CreateBroadcastResponseSuccessSchema,
  ListBroadcastsResponseSuccessSchema,
  GetBroadcastResponseSuccessSchema,
  UpdateBroadcastOptionsSchema,
  UpdateBroadcastResponseSuccessSchema,
  RemoveBroadcastResponseSuccessSchema,
  SendBroadcastOptionsSchema,
  SendBroadcastResponseSuccessSchema,
  CancelBroadcastResponseSuccessSchema,
  DuplicateBroadcastResponseSuccessSchema,
  ListBroadcastRecipientsResponseSuccessSchema,
  ListBroadcastClickedLinksResponseSuccessSchema,
} from '../components'

export const broadcastsHandler = new Hono()
  .get(
    '/broadcasts',
    describeRoute({
      operationId: 'broadcasts/list',
      tags: ['Broadcasts'],
      summary: 'Retrieve a list of broadcasts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListBroadcastsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts',
    describeRoute({
      operationId: 'broadcasts/create',
      tags: ['Broadcasts'],
      summary: 'Create a broadcast',
      responses: {
        '201': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(CreateBroadcastResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('json', CreateBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcasts/:id',
    describeRoute({
      operationId: 'broadcasts/get',
      tags: ['Broadcasts'],
      summary: 'Retrieve a single broadcast',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(GetBroadcastResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/broadcasts/:id',
    describeRoute({
      operationId: 'broadcasts/remove',
      tags: ['Broadcasts'],
      summary: 'Remove an existing broadcast that is in the draft status',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(RemoveBroadcastResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/broadcasts/:id',
    describeRoute({
      operationId: 'broadcasts/update',
      tags: ['Broadcasts'],
      summary: 'Update an existing broadcast',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(UpdateBroadcastResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UpdateBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/send',
    describeRoute({
      operationId: 'broadcasts/send',
      tags: ['Broadcasts'],
      summary: 'Send or schedule a broadcast',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SendBroadcastResponseSuccessSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', SendBroadcastOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/cancel',
    describeRoute({
      operationId: 'broadcasts/cancel',
      tags: ['Broadcasts'],
      summary: 'Cancel a broadcast',
      description:
        'Cancels a broadcast that is queued or scheduled. Canceling a queued broadcast stops it mid-send; emails already sent are not affected, but no further emails will go out.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(CancelBroadcastResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/broadcasts/:id/duplicate',
    describeRoute({
      operationId: 'broadcasts/duplicate',
      tags: ['Broadcasts'],
      summary: 'Duplicate a broadcast',
      description:
        'Creates a new draft broadcast with the same segment, topic, sender, subject, reply-to, preview text, and content as the source. The copy is named after the source with " (copy)" appended, truncated to 70 characters.',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(DuplicateBroadcastResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcasts/:id/recipients',
    describeRoute({
      operationId: 'broadcasts/recipients',
      tags: ['Broadcasts'],
      summary: 'Retrieve broadcast recipients',
      description:
        'Retrieve the recipients of a broadcast for a given event type, such as who opened, clicked, or bounced.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(ListBroadcastRecipientsResponseSuccessSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        type: "'sent' | 'delivered' | 'opened' | 'clicked' | 'bounced' | 'complained' | 'unsubscribed' | 'suppressed'",
        'email?': 'string',
        'bounce_type?': "'permanent' | 'transient' | 'undetermined'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/broadcasts/:id/clicked-links',
    describeRoute({
      operationId: 'broadcasts/list-clicked-links',
      tags: ['Broadcasts'],
      summary: "Retrieve a broadcast's clicked links",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(ListBroadcastClickedLinksResponseSuccessSchema),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
