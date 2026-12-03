import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BatchResponsePublicActorSchema,
  CollectionResponsePublicMessageForwardPagingSchema,
  CollectionResponsePublicThreadForwardPagingSchema,
  CollectionResponseWithTotalPublicChannelAccountSchema,
  CollectionResponseWithTotalPublicChannelSchema,
  CollectionResponseWithTotalPublicInboxSchema,
  PublicActorSchema,
  PublicChannelAccountSchema,
  PublicChannelSchema,
  PublicInboxSchema,
  PublicMessageContentSchema,
  PublicMessageSchema,
  PublicThreadSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsConversations202609ActorsBatchRead: t.procedure
    .input(
      type({
        'property?': 'string',
        inputs: type('string[]').describe(
          'An array of strings that are required for the batch operation. Each item in the array is a string.',
        ),
      }),
    )
    .output(BatchResponsePublicActorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ActorsActorId: t.procedure
    .input(type({ actorId: 'string', 'property?': 'string' }))
    .output(PublicActorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ChannelAccounts: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'channelId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'defaultPageLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'inboxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ChannelAccountsChannelAccountId: t.procedure
    .input(
      type({
        channelAccountId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'archived?': 'boolean',
      }),
    )
    .output(PublicChannelAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609Channels: t.procedure
    .input(
      type({
        'after?': 'string',
        'defaultPageLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
      }),
    )
    .output(CollectionResponseWithTotalPublicChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ChannelsChannelId: t.procedure
    .input(type({ channelId: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(PublicChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609Inboxes: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'defaultPageLength?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
      }),
    )
    .output(CollectionResponseWithTotalPublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609InboxesInboxId: t.procedure
    .input(
      type({
        inboxId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'archived?': 'boolean',
      }),
    )
    .output(PublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609Threads: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'associatedContactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'associatedTicketId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'association?': "'TICKET'[]",
        'inboxId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'latestMessageTimestampAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'property?': 'string',
        'sort?': 'string[]',
        'threadStatus?': "'CLOSED' | 'OPEN'",
      }),
    )
    .output(CollectionResponsePublicThreadForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadId: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'archived?': 'boolean',
        'association?': "'TICKET'[]",
        'property?': 'string',
      }),
    )
    .output(PublicThreadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversations202609ThreadsThreadId: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchConversationsConversations202609ThreadsThreadId: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'archived?': 'boolean',
        'status?': type("'CLOSED' | 'OPEN'").describe(
          "The current status of the thread. Valid values include 'OPEN' and 'CLOSED'.",
        ),
      }),
    )
    .output(PublicThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversations202609ThreadsThreadIdAssignee: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        actorId: type('string').describe(
          'The unique identifier of the actor to be assigned to the thread. It is a required string property.',
        ),
      }),
    )
    .output(PublicThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversations202609ThreadsThreadIdAssignee: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadIdMessages: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'after?': 'string',
        'archived?': 'boolean',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'property?': 'string',
        'sort?': 'string[]',
      }),
    )
    .output(CollectionResponsePublicMessageForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversations202609ThreadsThreadIdMessages: t.procedure
    .input(
      type({
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(PublicMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageId: t.procedure
    .input(
      type({
        messageId: 'string',
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'property?': 'string',
      }),
    )
    .output(PublicMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContent: t.procedure
    .input(
      type({
        messageId: 'string',
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'property?': 'string',
      }),
    )
    .output(PublicMessageContentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
