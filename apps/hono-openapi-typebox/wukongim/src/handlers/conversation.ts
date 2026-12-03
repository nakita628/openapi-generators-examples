import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConversationListRequestSchema,
  LegacyConversationSyncRequestSchema,
  ConversationListResponseSchema,
  LegacyConversationSyncItemSchema,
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
              schema: resolver(toStandardSchemaV1(ConversationListResponseSchema)),
            },
          },
        },
        '500': {
          description: 'Channel or storage read failed; no partial page or cursor is returned.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    msg: Type.Optional(Type.String()),
                    status: Type.Optional(Type.Integer()),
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
    validator('json', toStandardSchemaV1(ConversationListRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(LegacyConversationSyncItemSchema))),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(LegacyConversationSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
