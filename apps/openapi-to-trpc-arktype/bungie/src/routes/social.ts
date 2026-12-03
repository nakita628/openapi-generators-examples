import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendResponseSchema,
} from '../components'

const t = initTRPC.create()

export const SocialRouter = t.router({
  getSocialFriends: t.procedure
    .output(
      type({
        'Response?': SocialFriendsBungieFriendListResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialFriendsRequests: t.procedure
    .output(
      type({
        'Response?': SocialFriendsBungieFriendRequestListResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsAddMembershipId: t.procedure
    .input(type({ membershipId: 'string' }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsAcceptMembershipId: t.procedure
    .input(type({ membershipId: 'string' }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsDeclineMembershipId: t.procedure
    .input(type({ membershipId: 'string' }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRemoveMembershipId: t.procedure
    .input(type({ membershipId: 'string' }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsRemoveMembershipId: t.procedure
    .input(type({ membershipId: 'string' }))
    .output(
      type({
        'Response?': 'boolean',
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialPlatformFriendsFriendPlatformPage: t.procedure
    .input(
      type({
        friendPlatform: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        page: 'string',
      }),
    )
    .output(
      type({
        'Response?': SocialFriendsPlatformFriendResponseSchema,
        'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ThrottleSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ErrorStatus?': 'string',
        'Message?': 'string',
        'MessageData?': type({ '[string]': 'string' }),
        'DetailedErrorTrace?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
