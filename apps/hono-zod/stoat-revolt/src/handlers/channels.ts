import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  IdSchema,
  DataEditChannelSchema,
  DataCreateInviteSchema,
  DataMessageSendSchema,
  DataMessageSearchSchema,
  DataEditMessageSchema,
  OptionsBulkDeleteSchema,
  DataCreateGroupSchema,
  DataJoinCallSchema,
  DataSetRolePermissionsSchema,
  DataDefaultChannelPermissionsSchema,
  CreateWebhookBodySchema,
} from '../components'

export const channelsHandler = new Hono()
  .put(
    '/channels/:target/ack/:message',
    sValidator('param', z.object({ target: IdSchema, message: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/channels/:target',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        leave_silently: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Whether to not send a leave message' }),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataEditChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target/members', sValidator('param', z.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:target/invites',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataCreateInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce
              .bigint()
              .pipe(z.int64().min(1n).max(100n))
              .nullable()
              .meta({
                description:
                  'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
              }),
          )
          .exactOptional(),
        before: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Message id before which messages should be fetched' })
          .exactOptional(),
        after: z
          .string()
          .length(26)
          .nullable()
          .meta({ description: 'Message id after which messages should be fetched' })
          .exactOptional(),
        sort: z
          .union([
            z.literal('Relevance').meta({ description: 'Sort by the most relevant messages' }),
            z.literal('Latest').meta({ description: 'Sort by the newest messages first' }),
            z.literal('Oldest').meta({ description: 'Sort by the oldest messages first' }),
          ])
          .nullable()
          .meta({ description: 'Message sort direction' })
          .exactOptional(),
        nearby: z
          .string()
          .length(26)
          .nullable()
          .meta({
            description:
              "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
          })
          .exactOptional(),
        include_users: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description: 'Whether to include user (and member, if server channel) objects',
              }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'idempotency-key': z.string().exactOptional() })),
    sValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/search',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('json', DataMessageSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages/:msg',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target/messages/:msg',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema })),
    sValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/bulk',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', OptionsBulkDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/create', sValidator('json', DataCreateGroupSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/channels/:group_id/recipients/:member_id',
    sValidator('param', z.object({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    sValidator('param', z.object({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/join_call',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('json', DataJoinCallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    sValidator('param', z.object({ target: IdSchema, target_user: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/:role_id',
    sValidator('param', z.object({ target: IdSchema, role_id: z.string() })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataSetRolePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/default',
    sValidator('param', z.object({ target: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataDefaultChannelPermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    sValidator(
      'query',
      z.object({
        user_id: z
          .string()
          .nullable()
          .meta({ description: "Remove a specific user's reaction" })
          .exactOptional(),
        remove_all: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Remove all reactions' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    sValidator('param', z.object({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/webhooks',
    sValidator('param', z.object({ channel_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/webhooks',
    sValidator('param', z.object({ channel_id: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', CreateWebhookBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
