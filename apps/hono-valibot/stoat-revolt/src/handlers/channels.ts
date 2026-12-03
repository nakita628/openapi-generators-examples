import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ target: IdSchema, message: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/channels/:target',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          leave_silently: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to not send a leave message'),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataEditChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target/members', sValidator('param', v.object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .post(
    '/channels/:target/invites',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataCreateInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(1n),
                  v.maxValue(100n),
                ),
              ),
            ),
            v.description(
              'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
            ),
          ),
          before: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Message id before which messages should be fetched'),
          ),
          after: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description('Message id after which messages should be fetched'),
          ),
          sort: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(MessageSortSchema),
            ),
            v.description('Message sort direction'),
          ),
          nearby: v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(26))),
            v.description(
              "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
            ),
          ),
          include_users: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Whether to include user (and member, if server channel) objects'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    sValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/search',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('json', DataMessageSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages/:msg',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target/messages/:msg',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema })),
    sValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/bulk',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', OptionsBulkDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/create', sValidator('json', DataCreateGroupSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/channels/:group_id/recipients/:member_id',
    sValidator('param', v.object({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    sValidator('param', v.object({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/join_call',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('json', DataJoinCallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    sValidator('param', v.object({ target: IdSchema, target_user: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/:role_id',
    sValidator('param', v.object({ target: IdSchema, role_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataSetRolePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/default',
    sValidator('param', v.object({ target: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataDefaultChannelPermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          user_id: v.pipe(
            v.nullable(v.string()),
            v.description("Remove a specific user's reaction"),
          ),
          remove_all: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            v.description('Remove all reactions'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    sValidator('param', v.object({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/webhooks',
    sValidator('param', v.object({ channel_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/webhooks',
    sValidator('param', v.object({ channel_id: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', CreateWebhookBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
