import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorSchema,
  IdSchema,
  ChannelSchema,
  DiscoverRequestSchema,
  InviteSchema,
  MemberSchema,
  CreateServerLegacyResponseSchema,
  ServerSchema,
  RoleSchema,
  DataCreateServerSchema,
  FetchServerResponseSchema,
  DataEditServerSchema,
  DataCreateServerChannelSchema,
  AllMemberResponseSchema,
  MemberResponseSchema,
  DataMemberEditSchema,
  MemberQueryResponseSchema,
  ServerBanSchema,
  DataBanCreateSchema,
  BanListResultSchema,
  NewRoleResponseSchema,
  DataCreateRoleSchema,
  DataEditRoleSchema,
  DataSetServerRolePermissionSchema,
  DataPermissionsValueSchema,
  EmojiSchema,
  DataEditRoleRanksSchema,
  AuditLogQueryResponseSchema,
} from '../components'

export const serversHandler = new Hono()
  .post(
    '/servers/create',
    describeRoute({
      tags: ['Server Information'],
      summary: 'Create Server',
      description: 'Create a new server.',
      operationId: 'server_create_create_server',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(CreateServerLegacyResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('json', DataCreateServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target',
    describeRoute({
      tags: ['Server Information'],
      summary: 'Fetch Server',
      description: 'Fetch a server by its id.',
      operationId: 'server_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(FetchServerResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator(
      'query',
      type({
        'include_channels?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to include channels'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target',
    describeRoute({
      tags: ['Server Information'],
      summary: 'Delete / Leave Server',
      description: 'Deletes a server if owner otherwise leaves.',
      operationId: 'server_delete_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target',
    describeRoute({
      tags: ['Server Information'],
      summary: 'Edit Server',
      description: 'Edit a server by its id.',
      operationId: 'server_edit_edit',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ServerSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }, { 'Valid MFA Ticket': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataEditServerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/ack',
    describeRoute({
      tags: ['Server Information'],
      summary: 'Mark Server As Read',
      description: 'Mark all channels in a server as read.',
      operationId: 'server_ack_ack',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/:server/channels',
    describeRoute({
      tags: ['Server Information'],
      summary: 'Create Channel',
      description: 'Create a new Text or Voice channel.',
      operationId: 'channel_create_create_server_channel',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataCreateServerChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Fetch Members',
      description: 'Fetch all server members.',
      operationId: 'member_fetch_all_fetch_all',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AllMemberResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator(
      'query',
      type({
        'exclude_offline?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Whether to exclude offline users'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server_id/members/:member_id',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Fetch Member',
      description: 'Retrieve a member.',
      operationId: 'member_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MemberResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server_id: IdSchema, member_id: IdSchema })),
    validator(
      'query',
      type({
        'roles?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).or('null'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server_id/members/:member_id',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Kick Member',
      description: 'Removes a member from the server.',
      operationId: 'member_remove_kick',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server_id: IdSchema, member_id: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:server_id/members/:member_id',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Edit Member',
      description: 'Edit a member by their id.',
      operationId: 'member_edit_edit',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MemberSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server_id: IdSchema, member_id: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataMemberEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/members_experimental_query',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Query members by name',
      description:
        'Query members by a given name, this API is not stable and will be removed in the future.',
      operationId: 'member_experimental_query_member_experimental_query',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(MemberQueryResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator(
      'query',
      type({
        query: type('string').describe('String to search for'),
        experimental_api: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Discourage use of this API'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/bans/:target',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Ban User',
      description: 'Ban a user by their id.',
      operationId: 'ban_create_ban',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ServerBanSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server: IdSchema, target: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataBanCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/bans/:target',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Unban user',
      description: "Remove a user's ban.",
      operationId: 'ban_remove_unban',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server: IdSchema, target: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/bans',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Fetch Bans',
      description: 'Fetch all bans on a server.',
      operationId: 'ban_list_list',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(BanListResultSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/invites',
    describeRoute({
      tags: ['Server Members'],
      summary: 'Fetch Invites',
      description: 'Fetch all server invites.',
      operationId: 'invites_fetch_invites',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(type(InviteSchema).array()) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/servers/:target/roles',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Create Role',
      description: 'Creates a new server role.',
      operationId: 'roles_create_create',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(NewRoleResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataCreateRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/roles/:role_id',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Fetch Role',
      description: 'Fetch a role by its id.',
      operationId: 'roles_fetch_fetch',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(RoleSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema, role_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:target/roles/:role_id',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Delete Role',
      description: 'Delete a server role by its id.',
      operationId: 'roles_delete_delete',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema, role_id: 'string' })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/:role_id',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Edit Role',
      description: 'Edit a role by its id.',
      operationId: 'roles_edit_edit',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(RoleSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema, role_id: 'string' })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataEditRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/:role_id',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Set Role Permission',
      description: 'Sets permissions for the specified role in the server.',
      operationId: 'permissions_set_set_role_permission',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ServerSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema, role_id: 'string' })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataSetServerRolePermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:target/permissions/default',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Set Default Permission',
      description: 'Sets permissions for the default role in this server.',
      operationId: 'permissions_set_default_set_default_server_permissions',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ServerSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataPermissionsValueSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/emojis',
    describeRoute({
      tags: ['Server Customisation'],
      summary: 'Fetch Server Emoji',
      description: 'Fetch all emoji on a server.',
      operationId: 'emoji_list_list_emoji',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(type(EmojiSchema).array()) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/servers/:target/roles/ranks',
    describeRoute({
      tags: ['Server Permissions'],
      summary: 'Edits server roles ranks',
      description: "Edit's server role's ranks.",
      operationId: 'roles_edit_positions_edit_role_ranks',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ServerSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator('header', type({ 'x-audit-log-reason?': 'string' })),
    validator('json', DataEditRoleRanksSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:target/audit_logs',
    describeRoute({
      tags: ['Audit Logs'],
      summary: 'Audit Log Query',
      description: "Queries a server's audit logs.",
      operationId: 'audit_log_query_query',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(AuditLogQueryResponseSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ target: IdSchema })),
    validator(
      'query',
      type({
        'user?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who ran the action'),
        'target?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who the action is targetting'),
        'type?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Filter by the action type'),
        ),
        'before?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Entries before a certain entry id'),
        'after?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Entries after a certain entry id'),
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
            .describe('Maximum number of entries to fetch'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/servers/:server/discover',
    describeRoute({
      tags: ['Discover'],
      summary: 'Get Discover request status',
      description:
        'Fetches the status of your Discover request. If it has been approved or denied, the reason will be provided (if applicable). This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_get_discover_get',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(DiscoverRequestSchema) } },
        },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/servers/:server/discover',
    describeRoute({
      tags: ['Discover'],
      summary: 'Add server to Discover',
      description:
        'This puts your server into the Discover request queue. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_add_discover_add',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/servers/:server/discover',
    describeRoute({
      tags: ['Discover'],
      summary: 'Delete Discover request',
      description:
        'This cannot be used if your request is no longer in the queue (ie approved or rejected). If you wish to reapply after a rejection, submit another POST. This endpoint is ONLY USEFUL in production on stoat.chat/app .',
      operationId: 'discover_discover_remove_discover_remove',
      responses: {
        '204': { description: 'Success' },
        default: {
          description: 'An error occurred.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
      security: [{ 'Session Token': [] }],
    }),
    validator('param', type({ server: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
