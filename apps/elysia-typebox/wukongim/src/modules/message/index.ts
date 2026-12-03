import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  EventAppendRequestSchema,
  EventAppendResponseSchema,
  EventSyncItemSchema,
  EventSyncRequestSchema,
  EventSyncResponseSchema,
  MessageEventKeyMetaSchema,
  MessageEventMetaSchema,
  MessageEventSyncHintSchema,
  MessageHeaderSchema,
  MessageResponseSchema,
  MessageSearchRequestSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
  MessageSyncAckRequestSchema,
  MessageSyncRequestSchema,
  SuccessResponseSchema,
} from '../../components/schemas'
import { MessageModel } from './model'

export const message = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    EventAppendRequest: EventAppendRequestSchema,
    EventAppendResponse: EventAppendResponseSchema,
    EventSyncItem: EventSyncItemSchema,
    EventSyncRequest: EventSyncRequestSchema,
    EventSyncResponse: EventSyncResponseSchema,
    MessageEventKeyMeta: MessageEventKeyMetaSchema,
    MessageEventMeta: MessageEventMetaSchema,
    MessageEventSyncHint: MessageEventSyncHintSchema,
    MessageHeader: MessageHeaderSchema,
    MessageResponse: MessageResponseSchema,
    MessageSearchRequest: MessageSearchRequestSchema,
    MessageSendRequest: MessageSendRequestSchema,
    MessageSendResponse: MessageSendResponseSchema,
    MessageSyncAckRequest: MessageSyncAckRequestSchema,
    MessageSyncRequest: MessageSyncRequestSchema,
    SuccessResponse: SuccessResponseSchema,
  })
  .post('/message/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageSendRequest',
    response: { 200: 'MessageSendResponse' },
    detail: {
      tags: ['Message'],
      summary: 'Send Message',
      description: 'Send a message to a channel',
      operationId: 'postMessageSend',
    },
  })
  .post('/message/sendbatch', ({ body }) => { throw new Error('Not implemented') }, {
    body: MessageModel.postMessageSendbatchBody,
    response: { 200: MessageModel.postMessageSendbatchResponse200 },
    detail: {
      tags: ['Message'],
      summary: 'Send Batch Messages',
      description: 'Send multiple messages in batch',
      operationId: 'postMessageSendbatch',
    },
  })
  .post('/message/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageSyncRequest',
    response: { 200: MessageModel.postMessageSyncResponse200 },
    detail: {
      tags: ['Message'],
      summary: 'Message Sync (Deprecated)',
      description: 'Message synchronization in write mode (will be deprecated)',
      operationId: 'postMessageSync',
    },
  })
  .post('/message/syncack', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageSyncAckRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Message'],
      summary: 'Message Sync Acknowledgment (Deprecated)',
      description: 'Message synchronization acknowledgment in write mode (will be deprecated)',
      operationId: 'postMessageSyncack',
    },
  })
  .post('/message', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageSearchRequest',
    response: { 200: 'MessageResponse' },
    detail: {
      tags: ['Message'],
      summary: 'Search Single Message',
      description: 'Search for a single message',
      operationId: 'postMessage',
    },
  })
  .post('/message/event', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventAppendRequest',
    response: { 200: MessageModel.postMessageEventResponse200, 400: 'ErrorResponse' },
    detail: {
      tags: ['Message Event'],
      summary: 'Append Message Event',
      description:
        'Append an event on a message identified by `client_msg_no`. Message is the anchor entity; events are projections on top of that message.\n\n`event_key` identifies an event lane within the same message (defaults to `main`).\n\n**Routing:**\n- `stream.delta` is handled in memory cache for low latency.\n- All other event types are persisted through Raft.\n- Requests are automatically forwarded to the slot leader node.',
      operationId: 'postMessageEvent',
    },
  })
  .post('/message/eventsync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventSyncRequest',
    response: { 200: MessageModel.postMessageEventsyncResponse200, 400: 'ErrorResponse' },
    detail: {
      tags: ['Message Event'],
      summary: 'Sync Message Events',
      description:
        'Retrieve projected event states for a specific message by `client_msg_no`, ordered by `msg_event_seq`. Supports cursor-based pagination via `from_msg_event_seq` and optional `event_key` filtering.\n\nRequests are automatically forwarded to the slot leader node.',
      operationId: 'postMessageEventsync',
    },
  })
