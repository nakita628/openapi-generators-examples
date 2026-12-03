import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SuccessResponseSchema,
  ClearUnreadRequestSchema,
  SetUnreadRequestSchema,
  DeleteConversationRequestSchema,
} from '../components'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/clearUnread',
    describeRoute({
      summary: 'Clear Conversation Unread',
      description: 'Advance the membership badge baseline to the latest committed ordinary message',
      tags: ['Conversation'],
      responses: {
        '200': {
          description: 'Unread count cleared successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ClearUnreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/setUnread',
    describeRoute({
      summary: 'Set Conversation Unread',
      description:
        'Monotonically advance the membership badge baseline so unread is capped at the requested count',
      tags: ['Conversation'],
      responses: {
        '200': {
          description: 'Unread count set successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SetUnreadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/delete',
    describeRoute({
      summary: 'Delete Conversation',
      description: 'Hide currently visible history while preserving channel membership',
      tags: ['Conversation'],
      responses: {
        '200': {
          description: 'Conversation deleted successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/activate',
    describeRoute({
      summary: 'Activate Conversation',
      description: 'Prioritize a valid membership in future directory pages',
      tags: ['Conversation'],
      responses: {
        '200': {
          description: 'Conversation activated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(DeleteConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
