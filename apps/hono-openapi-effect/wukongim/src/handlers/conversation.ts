import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConversationListRequestSchema,
  LegacyConversationSyncRequestSchema,
  ConversationListResponseSchema,
  LegacyConversationSyncItemSchema,
} from '../components'

export const conversationHandler = new Hono()
  .post(
    '/conversation/list',
    describeRoute({
      summary: 'List Membership-Backed Conversations',
      description:
        'Reads Leader-persisted messages without runtime activation. Failed SENDs may appear. Any read error fails the page; retry the original cursor.',
      tags: ['Conversation'],
      responses: {
        '200': {
          description: 'Membership candidates scanned and conversations constructed',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationListResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Channel or storage read failed; no partial page or cursor is returned.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    msg: Schema.optionalKey(Schema.String),
                    status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description:
            'Maintenance, page admission exhaustion, or deadline exceeded; retry the original page.',
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ConversationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversation/sync',
    describeRoute({
      summary: 'Sync Conversations (Legacy)',
      description:
        'Legacy heads and recents read current-Leader persisted storage without runtime activation. Failed SENDs may appear. Any read failure aborts the request; retry the original request. Legacy fields, filters and cursor rules remain unchanged. List and sync share 16 active requests and a five-second deadline. Sync allows up to 1,000 candidates, 200 Channels per batch, 10,000 requested recent messages and 32 MiB of base/stream payloads; exhausted budgets fail without partial data.',
      tags: ['Conversation'],
      responses: {
        '200': {
          description: 'Legacy conversation synchronization result',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LegacyConversationSyncItemSchema)),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(LegacyConversationSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
