import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SuccessResponseSchema,
  ClearUnreadRequestSchema,
  SetUnreadRequestSchema,
  DeleteConversationRequestSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(ClearUnreadRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(SetUnreadRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(DeleteConversationRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessResponseSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(DeleteConversationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
