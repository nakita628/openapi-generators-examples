import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BulkMessageResponseSchema,
  ChannelSchema,
  CreateVoiceUserResponseSchema,
  DataCreateGroupSchema,
  DataDefaultChannelPermissionsSchema,
  FieldsChannelSchema,
  ISO8601TimestampSchema,
  IdSchema,
  InteractionsSchema,
  InviteSchema,
  MasqueradeSchema,
  MessageSchema,
  MessageSortSchema,
  OverrideSchema,
  ReplyIntentSchema,
  SendableEmbedSchema,
  UserSchema,
  VoiceInformationSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const channelsRouter = t.router({
  putChannelsTargetAckMessage: t.procedure
    .input(type({ target: IdSchema, message: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTarget: t.procedure
    .input(type({ target: IdSchema }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTarget: t.procedure
    .input(
      type({
        target: IdSchema,
        'leave_silently?': type('boolean | null').describe('Whether to not send a leave message'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTarget: t.procedure
    .input(
      type({
        target: IdSchema,
        'name?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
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
        'owner?': type('string | null').describe('Group owner'),
        'icon?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Icon\n\nProvide an Autumn attachment Id.'),
        'nsfw?': type('boolean | null').describe('Whether this channel is age-restricted'),
        'archived?': type('boolean | null').describe('Whether this channel is archived'),
        'voice?': type(VoiceInformationSchema)
          .or('null')
          .describe('Voice Information for voice channels'),
        'slowmode?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 21600n || ctx.mustBe('at most 21600')),
        )
          .or('null')
          .describe("The channel's slow mode delay in seconds, up to 6 hours"),
        'remove?': type(FieldsChannelSchema).array().describe('Fields to remove from channel'),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMembers: t.procedure
    .input(type({ target: IdSchema }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetInvites: t.procedure
    .input(
      type({
        target: IdSchema,
        'max_uses?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
            )
            .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
            .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        )
          .or('null')
          .describe('Maximum number of times this invite can be used'),
        'expires?': type(ISO8601TimestampSchema)
          .or('null')
          .describe('Number of seconds until this invite expires'),
      }),
    )
    .output(InviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessages: t.procedure
    .input(
      type({
        target: IdSchema,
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
          .describe(
            'Maximum number of messages to fetch\n\nFor fetching nearby messages, this is \\`(limit + 2)\\`.',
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
        'sort?': type(MessageSortSchema).or('null').describe('Message sort direction'),
        'nearby?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
          ),
        )
          .or('null')
          .describe(
            "Message id to search around\n\nSpecifying 'nearby' ignores 'before', 'after' and 'sort'. It will also take half of limit rounded as the limits to each side. It also fetches the message ID specified.",
          ),
        'include_users?': type('boolean | null').describe(
          'Whether to include user (and member, if server channel) objects',
        ),
      }),
    )
    .output(BulkMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessages: t.procedure
    .input(
      type({
        target: IdSchema,
        'nonce?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe(
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          ),
        'content?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
          ),
        )
          .or('null')
          .describe('Message content to send'),
        'attachments?': type('string[] | null').describe('Attachments to include in message'),
        'replies?': type(type(ReplyIntentSchema).array())
          .or('null')
          .describe('Messages to reply to'),
        'embeds?': type(type(SendableEmbedSchema).array())
          .or('null')
          .describe(
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
          ),
        'masquerade?': type(MasqueradeSchema)
          .or('null')
          .describe('Masquerade to apply to this message'),
        'interactions?': type(InteractionsSchema)
          .or('null')
          .describe('Information about how this message should be interacted with'),
        'flags?': type(
          'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
        ).describe(
          'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
        ),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetSearch: t.procedure
    .input(
      type({
        target: IdSchema,
        'query?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        )
          .or('null')
          .describe(
            'Full-text search query\n\nSee [MongoDB documentation](https://docs.mongodb.com/manual/text-search/#-text-operator) for more information.',
          ),
        'pinned?': type('boolean | null').describe(
          'Whether to only search for pinned messages, cannot be sent with `query`.',
        ),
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
          .describe('Maximum number of messages to fetch'),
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
        'sort?': MessageSortSchema.describe(
          'Message sort direction\n\nBy default, it will be sorted by latest.',
        ),
        'include_users?': type('boolean | null').describe(
          'Whether to include user (and member, if server channel) objects',
        ),
      }),
    )
    .output(BulkMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetMessagesMsgPin: t.procedure
    .input(type({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgPin: t.procedure
    .input(type({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsTargetMessagesMsg: t.procedure
    .input(type({ target: IdSchema, msg: IdSchema }))
    .output(MessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsg: t.procedure
    .input(type({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelsTargetMessagesMsg: t.procedure
    .input(
      type({
        target: IdSchema,
        msg: IdSchema,
        'content?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe('New message content'),
        'embeds?': type(type(type(SendableEmbedSchema).array()).and(type('0 <= unknown[] <= 10')))
          .or('null')
          .describe('Embeds to include in the message'),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesBulk: t.procedure
    .input(
      type({
        target: IdSchema,
        ids: type('string[]').and(type('1 <= unknown[] <= 100')).describe('Message IDs'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsCreate: t.procedure
    .input(DataCreateGroupSchema)
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsGroupIdRecipientsMemberId: t.procedure
    .input(type({ group_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsGroupIdRecipientsMemberId: t.procedure
    .input(type({ group_id: IdSchema, member_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsTargetJoinCall: t.procedure
    .input(
      type({
        target: IdSchema,
        'node?': type('string | null').describe('Name of the node to join'),
        'force_disconnect?': type('boolean | null').describe(
          'Whether to force disconnect any other existing voice connections\n\nUseful for disconnecting on another device and joining on a new.',
        ),
        'recipients?': type('string[] | null').describe(
          'Users which should be notified of the call starting\n\nOnly used when the user is the first one connected.',
        ),
      }),
    )
    .output(CreateVoiceUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetEndRingTargetUser: t.procedure
    .input(type({ target: IdSchema, target_user: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsRoleId: t.procedure
    .input(
      type({
        target: IdSchema,
        role_id: 'string',
        permissions: OverrideSchema.describe('Allow / deny values to set for this role'),
      }),
    )
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetPermissionsDefault: t.procedure
    .input(type({ target: IdSchema, body: DataDefaultChannelPermissionsSchema }))
    .output(ChannelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(type({ target: IdSchema, msg: IdSchema, emoji: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactionsEmoji: t.procedure
    .input(
      type({
        target: IdSchema,
        msg: IdSchema,
        emoji: IdSchema,
        'user_id?': type('string | null').describe("Remove a specific user's reaction"),
        'remove_all?': type('boolean | null').describe('Remove all reactions'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChannelsTargetMessagesMsgReactions: t.procedure
    .input(type({ target: IdSchema, msg: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdWebhooks: t.procedure
    .input(type({ channel_id: IdSchema }))
    .output(type(WebhookSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelsChannelIdWebhooks: t.procedure
    .input(
      type({
        channel_id: IdSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        ).or('null'),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
