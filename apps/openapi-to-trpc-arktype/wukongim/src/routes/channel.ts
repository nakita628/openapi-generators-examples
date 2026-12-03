import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlacklistRequestSchema,
  ChannelCreateRequestSchema,
  ChannelDeleteRequestSchema,
  ChannelInfoRequestSchema,
  ChannelMessageSyncRequestSchema,
  ChannelMessageSyncResponseSchema,
  ChannelRequestSchema,
  MessageResponseSchema,
  SubscriberAddRequestSchema,
  SubscriberRemoveRequestSchema,
  SuccessResponseSchema,
  WhitelistRequestSchema,
} from '../components'

const t = initTRPC.create()

export const channelRouter = t.router({
  postChannel: t.procedure
    .input(ChannelCreateRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelInfo: t.procedure
    .input(ChannelInfoRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelDelete: t.procedure
    .input(ChannelDeleteRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberAdd: t.procedure
    .input(SubscriberAddRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberRemove: t.procedure
    .input(SubscriberRemoveRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelSubscriberRemoveAll: t.procedure
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelMessagesync: t.procedure
    .input(ChannelMessageSyncRequestSchema)
    .output(ChannelMessageSyncResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelMaxMessageSeq: t.procedure
    .input(type({ channel_id: 'string', channel_type: '1 | 2' }))
    .output(
      type({ 'message_seq?': type('number.integer').describe('Maximum message sequence number') }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelLastMessage: t.procedure
    .input(type({ channel_id: 'string', channel_type: '1 | 2', 'login_uid?': 'string' }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistAdd: t.procedure
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistSet: t.procedure
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistRemove: t.procedure
    .input(BlacklistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelBlacklistRemoveAll: t.procedure
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistAdd: t.procedure
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistSet: t.procedure
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistRemove: t.procedure
    .input(WhitelistRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChannelWhitelistRemoveAll: t.procedure
    .input(ChannelRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelWhitelist: t.procedure
    .input(type({ channel_id: 'string', channel_type: 'number.integer' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
