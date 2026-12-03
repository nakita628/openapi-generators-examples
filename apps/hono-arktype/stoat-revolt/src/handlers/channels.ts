import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IdSchema,
  DataEditChannelSchema,
  DataCreateInviteSchema,
  DataMessageSendSchema,
  MessageSortSchema,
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
    sValidator('param', type({ target: IdSchema, message: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/channels/:target',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'leave_silently?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to not send a leave message'),
        ),
      }),
    ),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataEditChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target/members', sValidator('param', type({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:target/invites',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataCreateInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages',
    sValidator('param', type({ target: IdSchema })),
    sValidator(
      'query',
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
              .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
          )
            .or('null')
            .describe(
              'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            ),
        ),
        'before?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Message id before which messages should be fetched'),
        'after?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Message id after which messages should be fetched'),
        'sort?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(MessageSortSchema).or('null').describe('Message sort direction'),
        ),
        'nearby?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe(
            "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
          ),
        'include_users?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to include user (and member, if server channel) objects'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'idempotency-key?': 'string' })),
    sValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/search',
    sValidator('param', type({ target: IdSchema })),
    sValidator('json', DataMessageSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    sValidator('param', type({ target: IdSchema, msg: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    sValidator('param', type({ target: IdSchema, msg: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages/:msg',
    sValidator('param', type({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg',
    sValidator('param', type({ target: IdSchema, msg: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target/messages/:msg',
    sValidator('param', type({ target: IdSchema, msg: IdSchema })),
    sValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/bulk',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', OptionsBulkDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/create', sValidator('json', DataCreateGroupSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/channels/:group_id/recipients/:member_id',
    sValidator('param', type({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    sValidator('param', type({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/join_call',
    sValidator('param', type({ target: IdSchema })),
    sValidator('json', DataJoinCallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    sValidator('param', type({ target: IdSchema, target_user: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/:role_id',
    sValidator('param', type({ target: IdSchema, role_id: 'string' })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataSetRolePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/default',
    sValidator('param', type({ target: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataDefaultChannelPermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator('param', type({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator('param', type({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    sValidator(
      'query',
      type({
        'user_id?': type('string | null').describe("Remove a specific user's reaction"),
        'remove_all?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Remove all reactions'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    sValidator('param', type({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/webhooks',
    sValidator('param', type({ channel_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/webhooks',
    sValidator('param', type({ channel_id: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', CreateWebhookBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
