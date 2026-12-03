import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AllMemberResponseSchema,
  AuditLogQueryResponseSchema,
  BanListResultSchema,
  CategorySchema,
  ChannelSchema,
  CreateServerLegacyResponseSchema,
  DataCreateServerSchema,
  DiscoverRequestSchema,
  EmojiSchema,
  FetchServerResponseSchema,
  FieldsMemberSchema,
  FieldsRoleSchema,
  FieldsServerSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InviteSchema,
  LegacyServerChannelTypeSchema,
  MemberQueryResponseSchema,
  MemberResponseSchema,
  MemberSchema,
  NewRoleResponseSchema,
  OverrideSchema,
  RoleSchema,
  ServerBanSchema,
  ServerSchema,
  SystemMessageChannelsSchema,
  VoiceInformationSchema,
} from '../components'

const t = initTRPC.create()

export const serversRouter = t.router({
  postServersCreate: t.procedure
    .input(DataCreateServerSchema)
    .output(CreateServerLegacyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTarget: t.procedure
    .input(
      type({
        target: IdSchema,
        'include_channels?': type('boolean | null').describe('Whether to include channels'),
      }),
    )
    .output(FetchServerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTarget: t.procedure
    .input(
      type({
        target: IdSchema,
        'leave_silently?': type('boolean | null').describe('Whether to not send a leave message'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTarget: t.procedure
    .input(
      type({
        target: IdSchema,
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Server name'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Server description'),
        'icon?': type('string | null').describe('Attachment Id for icon'),
        'banner?': type('string | null').describe('Attachment Id for banner'),
        'categories?': type(type(CategorySchema).array())
          .or('null')
          .describe('Category structure for server'),
        'system_messages?': type(SystemMessageChannelsSchema)
          .or('null')
          .describe('System message configuration'),
        'flags?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Bitfield of server flags'),
        'discoverable?': type('boolean | null').describe(
          'Whether this server is public and should show up on [Revolt Discover](https://rvlt.gg)',
        ),
        'analytics?': type('boolean | null').describe(
          'Whether analytics should be collected for this server\n\nMust be enabled in order to show up on [Revolt Discover](https://rvlt.gg).',
        ),
        'owner?': type('string | null').describe('User id of the new owner'),
        'remove?': type(FieldsServerSchema).array().describe('Fields to remove from server object'),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetAck: t.procedure.input(type({ target: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServersServerChannels: t.procedure
    .input(
      type({
        server: IdSchema,
        'type?': LegacyServerChannelTypeSchema.describe('Channel type'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Channel name'),
        'description?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Channel description'),
        'nsfw?': type('boolean | null').describe('Whether this channel is age restricted'),
        'voice?': type(VoiceInformationSchema)
          .or('null')
          .describe('Voice Information for when this channel is also a voice channel'),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembers: t.procedure
    .input(
      type({
        target: IdSchema,
        'exclude_offline?': type('boolean | null').describe('Whether to exclude offline users'),
      }),
    )
    .output(AllMemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerIdMembersMemberId: t.procedure
    .input(type({ server_id: IdSchema, member_id: IdSchema, 'roles?': 'boolean | null' }))
    .output(MemberResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerIdMembersMemberId: t.procedure
    .input(type({ server_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersServerIdMembersMemberId: t.procedure
    .input(
      type({
        server_id: IdSchema,
        member_id: IdSchema,
        'nickname?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Member nickname'),
        'pronouns?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
        )
          .or('null')
          .describe('Member pronouns'),
        'avatar?': type('string | null').describe('Attachment Id to set for avatar'),
        'roles?': type('string[] | null').describe('Array of role ids'),
        'timeout?': type(ISO8601TimestampSchema)
          .or('null')
          .describe('Timestamp this member is timed out until'),
        'can_publish?': type('boolean | null').describe('server-wide voice muted'),
        'can_receive?': type('boolean | null').describe('server-wide voice deafened'),
        'voice_channel?': type('string | null').describe(
          'voice channel to move to if already in a voice channel',
        ),
        'remove?': type(FieldsMemberSchema)
          .array()
          .describe('Fields to remove from channel object'),
      }),
    )
    .output(MemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetMembersExperimentalQuery: t.procedure
    .input(
      type({
        target: IdSchema,
        query: type('string').describe('String to search for'),
        experimental_api: type('boolean').describe('Discourage use of this API'),
      }),
    )
    .output(MemberQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerBansTarget: t.procedure
    .input(
      type({
        server: IdSchema,
        target: IdSchema,
        'reason?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        )
          .or('null')
          .describe('Ban reason'),
        'delete_message_seconds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 604800n || ctx.mustBe('at most 604800')),
        )
          .or('null')
          .describe('Messages to delete in seconds'),
      }),
    )
    .output(ServerBanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersServerBansTarget: t.procedure
    .input(type({ server: IdSchema, target: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetBans: t.procedure
    .input(type({ target: IdSchema }))
    .output(BanListResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetInvites: t.procedure
    .input(type({ target: IdSchema }))
    .output(type(InviteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersTargetRoles: t.procedure
    .input(
      type({
        target: IdSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
          .describe('Role name'),
        'rank?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'Ranking position\n\nSmaller values take priority.\n\n**Removed** - no effect, use the edit server role positions route',
          ),
      }),
    )
    .output(NewRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetRolesRoleId: t.procedure
    .input(type({ target: IdSchema, role_id: 'string' }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServersTargetRolesRoleId: t.procedure
    .input(type({ target: IdSchema, role_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRoleId: t.procedure
    .input(
      type({
        target: IdSchema,
        role_id: 'string',
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('Role name'),
        'colour?': type(
          type('string')
            .and(
              /(?i)^(?:[a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|(repeating-)?(linear|conic|radial)-gradient\(([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+|\d+deg)([ ]+in[ ]+[a-z-]+([ ]+(shorter|longer|increasing|decreasing)[ ]+hue)?)?([ ]+(\d{1,3}%|0))?(,[ ]*([a-z ]+|var\(--[a-z\d-]+\)|rgba?\([\d, ]+\)|#[a-f0-9]+)([ ]+(\d{1,3}%|0))?)+\))$/,
            )
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Role colour'),
        'hoist?': type('boolean | null').describe(
          'Whether this role should be displayed separately',
        ),
        'rank?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'Ranking position\n\n**Removed** - no effect, use the edit server role positions route',
          ),
        'icon?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Role icon\n\nProvide an Autumn attachment Id.'),
        'remove?': type(FieldsRoleSchema).array().describe('Fields to remove from role object'),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsRoleId: t.procedure
    .input(
      type({
        target: IdSchema,
        role_id: 'string',
        permissions: OverrideSchema.describe('Allow / deny values for the role in this server.'),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersTargetPermissionsDefault: t.procedure
    .input(
      type({
        target: IdSchema,
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetEmojis: t.procedure
    .input(type({ target: IdSchema }))
    .output(type(EmojiSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchServersTargetRolesRanks: t.procedure
    .input(type({ target: IdSchema, ranks: 'string[]' }))
    .output(ServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersTargetAuditLogs: t.procedure
    .input(
      type({
        target: type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who the action is targetting'),
        'user?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe('Filter by who ran the action'),
        'type?': type('string[] | null').describe('Filter by the action type'),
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
        'limit?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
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
      }),
    )
    .output(AuditLogQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerDiscover: t.procedure
    .input(type({ server: IdSchema }))
    .output(DiscoverRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersServerDiscover: t.procedure.input(type({ server: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteServersServerDiscover: t.procedure.input(type({ server: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
