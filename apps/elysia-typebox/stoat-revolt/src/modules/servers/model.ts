import { t, type UnwrapSchema } from 'elysia'
import { EmojiSchema, InviteSchema } from '../../components/schemas'

export const ServersModel = {
  server_fetch_fetchParams: t.Object({ server_id: t.String() }),
  server_fetch_fetchQuery: t.Object({
    include_channels: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Whether to include channels' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  server_delete_deleteParams: t.Object({ server_id: t.String() }),
  server_delete_deleteQuery: t.Object({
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
  server_edit_editParams: t.Object({ server_id: t.String() }),
  server_edit_editHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  server_ack_ackParams: t.Object({ server_id: t.String() }),
  channel_create_create_server_channelParams: t.Object({ server_id: t.String() }),
  channel_create_create_server_channelHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  member_fetch_all_fetch_allParams: t.Object({ server_id: t.String() }),
  member_fetch_all_fetch_allQuery: t.Object({
    exclude_offline: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Boolean({ description: 'Whether to exclude offline users' }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  member_fetch_fetchParams: t.Object({ server_id: t.String(), member_id: t.String() }),
  member_fetch_fetchQuery: t.Object({
    roles: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  member_remove_kickParams: t.Object({ server_id: t.String(), member_id: t.String() }),
  member_remove_kickHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  member_edit_editParams: t.Object({ server_id: t.String(), member_id: t.String() }),
  member_edit_editHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  member_experimental_query_member_experimental_queryParams: t.Object({ server_id: t.String() }),
  member_experimental_query_member_experimental_queryQuery: t.Object({
    query: t.String({ description: 'String to search for' }),
    experimental_api: t.Boolean({ description: 'Discourage use of this API' }),
  }),
  ban_create_banParams: t.Object({ server_id: t.String(), target: t.String() }),
  ban_create_banHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  ban_remove_unbanParams: t.Object({ server_id: t.String(), target: t.String() }),
  ban_remove_unbanHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  ban_list_listParams: t.Object({ server_id: t.String() }),
  invites_fetch_invitesParams: t.Object({ server_id: t.String() }),
  invites_fetch_invitesResponse200: t.Array(InviteSchema),
  roles_create_createParams: t.Object({ server_id: t.String() }),
  roles_create_createHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  roles_fetch_fetchParams: t.Object({ server_id: t.String(), role_id: t.String() }),
  roles_delete_deleteParams: t.Object({ server_id: t.String(), role_id: t.String() }),
  roles_delete_deleteHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  roles_edit_editParams: t.Object({ server_id: t.String(), role_id: t.String() }),
  roles_edit_editHeaders: t.Object({ 'x-audit-log-reason': t.Optional(t.String()) }),
  permissions_set_set_role_permissionParams: t.Object({
    server_id: t.String(),
    role_id: t.String(),
  }),
  permissions_set_set_role_permissionHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  permissions_set_default_set_default_server_permissionsParams: t.Object({ server_id: t.String() }),
  permissions_set_default_set_default_server_permissionsHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  emoji_list_list_emojiParams: t.Object({ server_id: t.String() }),
  emoji_list_list_emojiResponse200: t.Array(EmojiSchema),
  roles_edit_positions_edit_role_ranksParams: t.Object({ server_id: t.String() }),
  roles_edit_positions_edit_role_ranksHeaders: t.Object({
    'x-audit-log-reason': t.Optional(t.String()),
  }),
  audit_log_query_queryParams: t.Object({ server_id: t.String() }),
  audit_log_query_queryQuery: t.Object({
    user: t.Optional(
      t.Union([
        t.String({ minLength: 26, maxLength: 26, description: 'Filter by who ran the action' }),
        t.Null(),
      ]),
    ),
    target: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description: 'Filter by who the action is targetting',
        }),
        t.Null(),
      ]),
    ),
    type: t.Optional(
      t.Union([t.Array(t.String(), { description: 'Filter by the action type' }), t.Null()]),
    ),
    before: t.Optional(
      t.Union([
        t.String({
          minLength: 26,
          maxLength: 26,
          description: 'Entries before a certain entry id',
        }),
        t.Null(),
      ]),
    ),
    after: t.Optional(
      t.Union([
        t.String({ minLength: 26, maxLength: 26, description: 'Entries after a certain entry id' }),
        t.Null(),
      ]),
    ),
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
                description: 'Maximum number of entries to fetch',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  discover_discover_get_discover_getParams: t.Object({ server_id: t.String() }),
  discover_discover_add_discover_addParams: t.Object({ server_id: t.String() }),
  discover_discover_remove_discover_removeParams: t.Object({ server_id: t.String() }),
} as const

export type ServersModel = {
  [k in keyof typeof ServersModel]: UnwrapSchema<(typeof ServersModel)[k]>
}
