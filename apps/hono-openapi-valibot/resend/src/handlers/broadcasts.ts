import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        type: v.picklist([
          'sent',
          'delivered',
          'opened',
          'clicked',
          'bounced',
          'complained',
          'unsubscribed',
          'suppressed',
        ]),
        email: v.optional(v.string()),
        bounce_type: v.optional(v.picklist(['permanent', 'transient', 'undetermined'])),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
