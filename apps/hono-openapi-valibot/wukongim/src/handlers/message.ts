import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SuccessResponseSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
  MessageResponseSchema,
  MessageSearchRequestSchema,
  MessageSyncRequestSchema,
  MessageSyncAckRequestSchema,
  EventAppendRequestSchema,
  EventAppendResponseSchema,
  EventSyncRequestSchema,
  EventSyncResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const messageHandler = new Hono()
  .post(
    '/message/send',
    describeRoute({
      summary: 'Send Message',
      description: 'Send a message to a channel',
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Message sent successfully',
          content: { 'application/json': { schema: resolver(MessageSendResponseSchema) } },
        },
      },
    }),
    validator('json', MessageSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/sendbatch',
    describeRoute({
      summary: 'Send Batch Messages',
      description: 'Send multiple messages in batch',
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Batch messages sent successfully',
          content: { 'application/json': { schema: resolver(v.array(MessageSendResponseSchema)) } },
        },
      },
    }),
    validator('json', v.array(MessageSendRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/sync',
    describeRoute({
      summary: 'Message Sync (Deprecated)',
      description: 'Message synchronization in write mode (will be deprecated)',
      deprecated: true,
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Messages synchronized successfully',
          content: { 'application/json': { schema: resolver(v.array(MessageResponseSchema)) } },
        },
      },
    }),
    validator('json', MessageSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/syncack',
    describeRoute({
      summary: 'Message Sync Acknowledgment (Deprecated)',
      description: 'Message synchronization acknowledgment in write mode (will be deprecated)',
      deprecated: true,
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Sync acknowledgment processed successfully',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
      },
    }),
    validator('json', MessageSyncAckRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message',
    describeRoute({
      summary: 'Search Single Message',
      description: 'Search for a single message',
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Message found',
          content: { 'application/json': { schema: resolver(MessageResponseSchema) } },
        },
      },
    }),
    validator('json', MessageSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/event',
    describeRoute({
      summary: 'Append Message Event',
      description:
        'Append an event on a message identified by `client_msg_no`. Message is the anchor entity; events are projections on top of that message.\n\n`event_key` identifies an event lane within the same message (defaults to `main`).\n\n**Routing:**\n- `stream.delta` is handled in memory cache for low latency.\n- All other event types are persisted through Raft.\n- Requests are automatically forwarded to the slot leader node.',
      tags: ['Message Event'],
      responses: {
        '200': {
          description: 'Event appended successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [200] }),
                    ),
                    data: EventAppendResponseSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Possible causes: missing required fields, stream already closed.',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('json', EventAppendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/message/eventsync',
    describeRoute({
      summary: 'Sync Message Events',
      description:
        'Retrieve projected event states for a specific message by `client_msg_no`, ordered by `msg_event_seq`. Supports cursor-based pagination via `from_msg_event_seq` and optional `event_key` filtering.\n\nRequests are automatically forwarded to the slot leader node.',
      tags: ['Message Event'],
      responses: {
        '200': {
          description: 'Events synced successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [200] }),
                    ),
                    data: EventSyncResponseSchema,
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        },
      },
    }),
    validator('json', EventSyncRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
