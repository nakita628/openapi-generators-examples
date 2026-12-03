import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChannelSchema,
  DataChangeUsernameSchema,
  DataSendFriendRequestSchema,
  DataUserProfileSchema,
  FieldsUserSchema,
  FlagResponseSchema,
  IdSchema,
  MutualResponseSchema,
  UserProfileSchema,
  UserSchema,
  UserStatusSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTarget: t.procedure
    .input(type({ target: IdSchema }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersTarget: t.procedure
    .input(
      type({
        target: IdSchema,
        'display_name?': type(
          type('string')
            .and(/^[^\u200B\n\r]+$/)
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        )
          .or('null')
          .describe('New display name'),
        'pronouns?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters')),
        )
          .or('null')
          .describe('New pronouns'),
        'avatar?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        )
          .or('null')
          .describe('Attachment Id for avatar'),
        'status?': type(UserStatusSchema).or('null').describe('New user status'),
        'profile?': type(DataUserProfileSchema)
          .or('null')
          .describe('New user profile data\n\nThis is applied as a partial.'),
        'badges?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Bitfield of user badges'),
        'flags?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Enum of user flags'),
        'remove?': type(FieldsUserSchema).array().describe('Fields to remove from user object'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetFlags: t.procedure
    .input(type({ target: IdSchema }))
    .output(FlagResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersMeUsername: t.procedure
    .input(DataChangeUsernameSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetDefaultAvatar: t.procedure.input(type({ target: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTargetProfile: t.procedure
    .input(type({ target: IdSchema }))
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersDms: t.procedure.output(type(ChannelSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersTargetDm: t.procedure
    .input(type({ target: IdSchema }))
    .output(ChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersTargetMutual: t.procedure
    .input(type({ target: IdSchema }))
    .output(MutualResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetFriend: t.procedure
    .input(type({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetFriend: t.procedure
    .input(type({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersTargetBlock: t.procedure
    .input(type({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTargetBlock: t.procedure
    .input(type({ target: IdSchema }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersFriend: t.procedure
    .input(DataSendFriendRequestSchema)
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
