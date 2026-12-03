import { t, type UnwrapSchema } from 'elysia'
import { UserSchema, WebhookSchema } from '../../components/schemas'

export const ChannelsModel = {
  channel_ack_ackParams: t.Object({ channel_id: t.String(), message: t.String() }),
  channel_fetch_fetchParams: t.Object({ channel_id: t.String() }),
  channel_delete_deleteParams: t.Object({ channel_id: t.String() }),
  channel_delete_deleteQuery: t.Object({
    leave_silently: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Whether to not send a leave message' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  channel_delete_deleteHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  channel_edit_editParams: t.Object({ channel_id: t.String() }),
  channel_edit_editHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  members_fetch_fetch_membersParams: t.Object({ channel_id: t.String() }),
  members_fetch_fetch_membersResponse200: t.Array(UserSchema),
  invite_create_create_inviteParams: t.Object({ channel_id: t.String() }),
  invite_create_create_inviteHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  message_query_queryParams: t.Object({ channel_id: t.String() }),
  message_query_queryQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int64',
                minimum: 1,
                maximum: 100,
                description:
                  'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    before: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description: 'Message id before which messages should be fetched',
        }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description: 'Message id after which messages should be fetched',
        }),
        t.Null(),
      ]),
    ),
    sort: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('Relevance', { description: 'Sort by the most relevant messages' }),
            t.Literal('Latest', { description: 'Sort by the newest messages first' }),
            t.Literal('Oldest', { description: 'Sort by the oldest messages first' }),
          ],
          { description: 'Message sort direction' },
        ),
        t.Null(),
      ]),
    ),
    nearby: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description:
            "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
        }),
        t.Null(),
      ]),
    ),
    include_users: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description: 'Whether to include user (and member, if server channel) objects',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  message_send_message_sendParams: t.Object({ channel_id: t.String() }),
  message_send_message_sendHeaders: t.Object({ 'idempotency-key': t.Optional(t.String()) }),
  message_search_searchParams: t.Object({ channel_id: t.String() }),
  message_pin_message_pinParams: t.Object({ channel_id: t.String(), msg: t.String() }),
  message_pin_message_pinHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  message_unpin_message_unpinParams: t.Object({ channel_id: t.String(), msg: t.String() }),
  message_unpin_message_unpinHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  message_fetch_fetchParams: t.Object({ channel_id: t.String(), msg: t.String() }),
  message_delete_deleteParams: t.Object({ channel_id: t.String(), msg: t.String() }),
  message_delete_deleteHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  message_edit_editParams: t.Object({ channel_id: t.String(), msg: t.String() }),
  message_bulk_delete_bulk_delete_messagesParams: t.Object({ channel_id: t.String() }),
  message_bulk_delete_bulk_delete_messagesHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  group_add_member_add_memberParams: t.Object({ channel_id: t.String(), member_id: t.String() }),
  group_remove_member_remove_memberParams: t.Object({
    channel_id: t.String(),
    member_id: t.String(),
  }),
  voice_join_callParams: t.Object({ channel_id: t.String() }),
  voice_stop_ring_stop_ringParams: t.Object({ channel_id: t.String(), target_user: t.String() }),
  permissions_set_set_role_permissionsParams: t.Object({
    channel_id: t.String(),
    role_id: t.String(),
  }),
  permissions_set_set_role_permissionsHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  permissions_set_default_set_default_channel_permissionsParams: t.Object({
    channel_id: t.String(),
  }),
  permissions_set_default_set_default_channel_permissionsHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  message_react_react_messageParams: t.Object({
    channel_id: t.String(),
    msg: t.String(),
    emoji: t.String(),
  }),
  message_unreact_unreact_messageParams: t.Object({
    channel_id: t.String(),
    msg: t.String(),
    emoji: t.String(),
  }),
  message_unreact_unreact_messageQuery: t.Object({
    user_id: t.Optional(
      t.Union([t.String({ description: "Remove a specific user's reaction" }), t.Null()]),
    ),
    remove_all: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Remove all reactions' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  message_clear_reactions_clear_reactionsParams: t.Object({
    channel_id: t.String(),
    msg: t.String(),
  }),
  webhook_fetch_all_fetch_webhooksParams: t.Object({ channel_id: t.String() }),
  webhook_fetch_all_fetch_webhooksResponse200: t.Array(WebhookSchema),
  webhook_create_create_webhookParams: t.Object({ channel_id: t.String() }),
  webhook_create_create_webhookHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
