import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageSendResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageSendRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageSendResponseSchema))),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(MessageSendRequestSchema))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MessageResponseSchema))),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageSyncRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageSyncAckRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(MessageSearchRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
                    ),
                    data: Schema.optionalKey(EventAppendResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request. Possible causes: missing required fields, stream already closed.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventAppendRequestSchema)),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
                    ),
                    data: Schema.optionalKey(EventSyncResponseSchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
