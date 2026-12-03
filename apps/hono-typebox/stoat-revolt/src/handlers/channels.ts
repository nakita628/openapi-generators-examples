import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ target: IdSchema, message: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/channels/:target', tbValidator('param', Type.Object({ target: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/channels/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        leave_silently: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataEditChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/members',
    tbValidator('param', Type.Object({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/invites',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataCreateInviteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        before: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'Message id before which messages should be fetched',
            }),
            Type.Null(),
          ]),
        ),
        after: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description: 'Message id after which messages should be fetched',
            }),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(Type.Union([MessageSortSchema, Type.Null()])),
        nearby: Type.Optional(
          Type.Union([
            Type.String({
              minLength: 26,
              maxLength: 26,
              description:
                "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
            }),
            Type.Null(),
          ]),
        ),
        include_users: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'idempotency-key': Type.Optional(Type.String()) })),
    tbValidator('json', DataMessageSendSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/search',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('json', DataMessageSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:target/messages/:msg',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/channels/:target/messages/:msg',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema })),
    tbValidator('json', DataEditMessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/bulk',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', OptionsBulkDeleteSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/channels/create', tbValidator('json', DataCreateGroupSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/channels/:group_id/recipients/:member_id',
    tbValidator('param', Type.Object({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    tbValidator('param', Type.Object({ group_id: IdSchema, member_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:target/join_call',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('json', DataJoinCallSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    tbValidator('param', Type.Object({ target: IdSchema, target_user: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/:role_id',
    tbValidator('param', Type.Object({ target: IdSchema, role_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataSetRolePermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/permissions/default',
    tbValidator('param', Type.Object({ target: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataDefaultChannelPermissionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema, emoji: IdSchema })),
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.Optional(
          Type.Union([
            Type.String({ description: "Remove a specific user's reaction" }),
            Type.Null(),
          ]),
        ),
        remove_all: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    tbValidator('param', Type.Object({ target: IdSchema, msg: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channels/:channel_id/webhooks',
    tbValidator('param', Type.Object({ channel_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channels/:channel_id/webhooks',
    tbValidator('param', Type.Object({ channel_id: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', CreateWebhookBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
