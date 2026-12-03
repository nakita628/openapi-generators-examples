import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const SocialRouter = t.router({
  getSocialFriends: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSocialFriendsAddMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRemoveMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialFriendsRequests: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSocialFriendsRequestsAcceptMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsDeclineMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSocialFriendsRequestsRemoveMembershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSocialPlatformFriendsFriendPlatformPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendPlatform: Schema.Number.check(Schema.isInt32()),
          page: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
