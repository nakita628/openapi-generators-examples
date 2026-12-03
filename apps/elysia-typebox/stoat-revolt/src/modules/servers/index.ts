import { Elysia, t } from 'elysia'
import {
  AllMemberResponseSchema,
  AuditLogEntrySchema,
  AuditLogEntryActionSchema,
  AuditLogQueryResponseSchema,
  BanListResultSchema,
  BannedUserSchema,
  BotInformationSchema,
  CategorySchema,
  ChannelSchema,
  CreateServerLegacyResponseSchema,
  DataBanCreateSchema,
  DataCreateRoleSchema,
  DataCreateServerSchema,
  DataCreateServerChannelSchema,
  DataEditRoleSchema,
  DataEditRoleRanksSchema,
  DataEditServerSchema,
  DataMemberEditSchema,
  DataPermissionsValueSchema,
  DataSetServerRolePermissionSchema,
  DiscoverRequestSchema,
  DiscoverRequestStatusSchema,
  DiscoverRequestTypeSchema,
  EmojiSchema,
  EmojiParentSchema,
  ErrorSchema,
  FetchServerResponseSchema,
  FieldsMemberSchema,
  FieldsRoleSchema,
  FieldsServerSchema,
  FileSchema,
  ISO8601TimestampSchema,
  InviteSchema,
  LegacyServerChannelTypeSchema,
  MemberSchema,
  MemberCompositeKeySchema,
  MemberQueryResponseSchema,
  MemberResponseSchema,
  MetadataSchema,
  NewRoleResponseSchema,
  OverrideSchema,
  OverrideFieldSchema,
  PartialChannelSchema,
  PartialEmojiSchema,
  PartialMemberSchema,
  PartialRoleSchema,
  PartialServerSchema,
  PresenceSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  RoleSchema,
  ServerSchema,
  ServerBanSchema,
  SystemMessageChannelsSchema,
  UserSchema,
  UserStatusSchema,
  VoiceInformationSchema,
} from '../../components/schemas'
import { ServersModel } from './model'

export const servers = new Elysia()
  .model({
    AllMemberResponse: AllMemberResponseSchema,
    AuditLogEntry: AuditLogEntrySchema,
    AuditLogEntryAction: AuditLogEntryActionSchema,
    AuditLogQueryResponse: AuditLogQueryResponseSchema,
    BanListResult: BanListResultSchema,
    BannedUser: BannedUserSchema,
    BotInformation: BotInformationSchema,
    Category: CategorySchema,
    Channel: ChannelSchema,
    CreateServerLegacyResponse: CreateServerLegacyResponseSchema,
    DataBanCreate: DataBanCreateSchema,
    DataCreateRole: DataCreateRoleSchema,
    DataCreateServer: DataCreateServerSchema,
    DataCreateServerChannel: DataCreateServerChannelSchema,
    DataEditRole: DataEditRoleSchema,
    DataEditRoleRanks: DataEditRoleRanksSchema,
    DataEditServer: DataEditServerSchema,
    DataMemberEdit: DataMemberEditSchema,
    DataPermissionsValue: DataPermissionsValueSchema,
    DataSetServerRolePermission: DataSetServerRolePermissionSchema,
    DiscoverRequest: DiscoverRequestSchema,
    DiscoverRequestStatus: DiscoverRequestStatusSchema,
    DiscoverRequestType: DiscoverRequestTypeSchema,
    Emoji: EmojiSchema,
    EmojiParent: EmojiParentSchema,
    Error: ErrorSchema,
    FetchServerResponse: FetchServerResponseSchema,
    FieldsMember: FieldsMemberSchema,
    FieldsRole: FieldsRoleSchema,
    FieldsServer: FieldsServerSchema,
    File: FileSchema,
    ISO8601Timestamp: ISO8601TimestampSchema,
    Invite: InviteSchema,
    LegacyServerChannelType: LegacyServerChannelTypeSchema,
    Member: MemberSchema,
    MemberCompositeKey: MemberCompositeKeySchema,
    MemberQueryResponse: MemberQueryResponseSchema,
    MemberResponse: MemberResponseSchema,
    Metadata: MetadataSchema,
    NewRoleResponse: NewRoleResponseSchema,
    Override: OverrideSchema,
    OverrideField: OverrideFieldSchema,
    PartialChannel: PartialChannelSchema,
    PartialEmoji: PartialEmojiSchema,
    PartialMember: PartialMemberSchema,
    PartialRole: PartialRoleSchema,
    PartialServer: PartialServerSchema,
    Presence: PresenceSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    Role: RoleSchema,
    Server: ServerSchema,
    ServerBan: ServerBanSchema,
    SystemMessageChannels: SystemMessageChannelsSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
    VoiceInformation: VoiceInformationSchema,
  })
  .post('/servers/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataCreateServer',
    response: { 200: 'CreateServerLegacyResponse', default: 'Error' },
    detail: {
      tags: ['Server Information'],
      summary: 'Create Server',
      description: 'Create a new server.',
      operationId: 'server_create_create_server',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServersModel.server_fetch_fetchParams,
    query: ServersModel.server_fetch_fetchQuery,
    response: { 200: 'FetchServerResponse', default: 'Error' },
    detail: {
      tags: ['Server Information'],
      summary: 'Fetch Server',
      description: 'Fetch a server by its id.',
      operationId: 'server_fetch_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/servers/:server_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServersModel.server_delete_deleteParams,
    query: ServersModel.server_delete_deleteQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Server Information'],
      summary: 'Delete / Leave Server',
      description: 'Deletes a server if owner otherwise leaves.',
      operationId: 'server_delete_delete',
      security: [{ 'Session Token': [] }, { 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .patch('/servers/:server_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.server_edit_editParams,
    headers: ServersModel.server_edit_editHeaders,
    body: 'DataEditServer',
    response: { 200: 'Server', default: 'Error' },
    detail: {
      tags: ['Server Information'],
      summary: 'Edit Server',
      description: 'Edit a server by its id.',
      operationId: 'server_edit_edit',
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    },
  })
  .put('/servers/:server_id/ack', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.server_ack_ackParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Server Information'],
      summary: 'Mark Server As Read',
      description: 'Mark all channels in a server as read.',
      operationId: 'server_ack_ack',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/servers/:server_id/channels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.channel_create_create_server_channelParams,
    headers: ServersModel.channel_create_create_server_channelHeaders,
    body: 'DataCreateServerChannel',
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Server Information'],
      summary: 'Create Channel',
      description: 'Create a new Text or Voice channel.',
      operationId: 'channel_create_create_server_channel',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServersModel.member_fetch_all_fetch_allParams,
    query: ServersModel.member_fetch_all_fetch_allQuery,
    response: { 200: 'AllMemberResponse', default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Fetch Members',
      description: 'Fetch all server members.',
      operationId: 'member_fetch_all_fetch_all',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/members/:member_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServersModel.member_fetch_fetchParams,
    query: ServersModel.member_fetch_fetchQuery,
    response: { 200: 'MemberResponse', default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Fetch Member',
      description: 'Retrieve a member.',
      operationId: 'member_fetch_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/servers/:server_id/members/:member_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServersModel.member_remove_kickParams,
    headers: ServersModel.member_remove_kickHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Kick Member',
      description: 'Removes a member from the server.',
      operationId: 'member_remove_kick',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/servers/:server_id/members/:member_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.member_edit_editParams,
    headers: ServersModel.member_edit_editHeaders,
    body: 'DataMemberEdit',
    response: { 200: 'Member', default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Edit Member',
      description: 'Edit a member by their id.',
      operationId: 'member_edit_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/members_experimental_query', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServersModel.member_experimental_query_member_experimental_queryParams,
    query: ServersModel.member_experimental_query_member_experimental_queryQuery,
    response: { 200: 'MemberQueryResponse', default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Query members by name',
      description:
        'Query members by a given name, this API is not stable and will be removed in the future.',
      operationId: 'member_experimental_query_member_experimental_query',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/servers/:server_id/bans/:target', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.ban_create_banParams,
    headers: ServersModel.ban_create_banHeaders,
    body: 'DataBanCreate',
    response: { 200: 'ServerBan', default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Ban User',
      description: 'Ban a user by their id.',
      operationId: 'ban_create_ban',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/servers/:server_id/bans/:target', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServersModel.ban_remove_unbanParams,
    headers: ServersModel.ban_remove_unbanHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Unban user',
      description: "Remove a user's ban.",
      operationId: 'ban_remove_unban',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/bans', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.ban_list_listParams,
    response: { 200: 'BanListResult', default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Fetch Bans',
      description: 'Fetch all bans on a server.',
      operationId: 'ban_list_list',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/invites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.invites_fetch_invitesParams,
    response: { 200: ServersModel.invites_fetch_invitesResponse200, default: 'Error' },
    detail: {
      tags: ['Server Members'],
      summary: 'Fetch Invites',
      description: 'Fetch all server invites.',
      operationId: 'invites_fetch_invites',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/servers/:server_id/roles', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.roles_create_createParams,
    headers: ServersModel.roles_create_createHeaders,
    body: 'DataCreateRole',
    response: { 200: 'NewRoleResponse', default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Create Role',
      description: 'Creates a new server role.',
      operationId: 'roles_create_create',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/roles/:role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.roles_fetch_fetchParams,
    response: { 200: 'Role', default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Fetch Role',
      description: 'Fetch a role by its id.',
      operationId: 'roles_fetch_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/servers/:server_id/roles/:role_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ServersModel.roles_delete_deleteParams,
    headers: ServersModel.roles_delete_deleteHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Delete Role',
      description: 'Delete a server role by its id.',
      operationId: 'roles_delete_delete',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/servers/:server_id/roles/:role_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.roles_edit_editParams,
    headers: ServersModel.roles_edit_editHeaders,
    body: 'DataEditRole',
    response: { 200: 'Role', default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Edit Role',
      description: 'Edit a role by its id.',
      operationId: 'roles_edit_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/servers/:server_id/permissions/:role_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.permissions_set_set_role_permissionParams,
    headers: ServersModel.permissions_set_set_role_permissionHeaders,
    body: 'DataSetServerRolePermission',
    response: { 200: 'Server', default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Set Role Permission',
      description: 'Sets permissions for the specified role in the server.',
      operationId: 'permissions_set_set_role_permission',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/servers/:server_id/permissions/default', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.permissions_set_default_set_default_server_permissionsParams,
    headers: ServersModel.permissions_set_default_set_default_server_permissionsHeaders,
    body: 'DataPermissionsValue',
    response: { 200: 'Server', default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Set Default Permission',
      description: 'Sets permissions for the default role in this server.',
      operationId: 'permissions_set_default_set_default_server_permissions',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/emojis', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.emoji_list_list_emojiParams,
    response: { 200: ServersModel.emoji_list_list_emojiResponse200, default: 'Error' },
    detail: {
      tags: ['Server Customisation'],
      summary: 'Fetch Server Emoji',
      description: 'Fetch all emoji on a server.',
      operationId: 'emoji_list_list_emoji',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/servers/:server_id/roles/ranks', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ServersModel.roles_edit_positions_edit_role_ranksParams,
    headers: ServersModel.roles_edit_positions_edit_role_ranksHeaders,
    body: 'DataEditRoleRanks',
    response: { 200: 'Server', default: 'Error' },
    detail: {
      tags: ['Server Permissions'],
      summary: 'Edits server roles ranks',
      description: "Edit's server role's ranks.",
      operationId: 'roles_edit_positions_edit_role_ranks',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/audit_logs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ServersModel.audit_log_query_queryParams,
    query: ServersModel.audit_log_query_queryQuery,
    response: { 200: 'AuditLogQueryResponse', default: 'Error' },
    detail: {
      tags: ['Audit Logs'],
      summary: 'Audit Log Query',
      description: "Queries a server's audit logs.",
      operationId: 'audit_log_query_query',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/servers/:server_id/discover', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.discover_discover_get_discover_getParams,
    response: { 200: 'DiscoverRequest', default: 'Error' },
    detail: {
      tags: ['Discover'],
      summary: 'Get Discover request status',
      description:
        'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_get_discover_get',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/servers/:server_id/discover', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.discover_discover_add_discover_addParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Discover'],
      summary: 'Add server to Discover',
      description:
        'This puts your server into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_add_discover_add',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/servers/:server_id/discover', ({ params }) => { throw new Error('Not implemented') }, {
    params: ServersModel.discover_discover_remove_discover_removeParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Discover'],
      summary: 'Delete Discover request',
      description:
        'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_remove_discover_remove',
      security: [{ 'Session Token': [] }],
    },
  })
