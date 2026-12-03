import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LearnerResponseSchema,
  OfferingMetadataResponseSchema,
  UserBadgeSchema,
  UserMetadataSchema,
  UserProfileRequestSchema,
  UserResponseSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersAllProgress: t.procedure
    .input(type({ '$top?': 'string', '$orderby?': 'string', '$filter?': 'string' }))
    .output(
      type({
        'data?': type({ 'progress?': type(LearnerResponseSchema).array() }),
        'top?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmail: t.procedure
    .input(type({ userEmail: 'string.email' }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserEmail: t.procedure
    .input(
      type({
        userEmail: 'string.email',
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'firstName?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'lastName?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'metadata?': UserMetadataSchema,
        'personId?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'profile?': UserProfileRequestSchema,
        'sendInvite?': 'boolean',
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailBadges: t.procedure
    .input(type({ userEmail: 'string.email' }))
    .output(type(UserBadgeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailInviteEmail: t.procedure
    .input(type({ userEmail: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailOfferings: t.procedure
    .input(type({ userEmail: 'string.email' }))
    .output(type(OfferingMetadataResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailOfferings: t.procedure
    .input(type({ userEmail: 'string.email', body: 'string[]' }))
    .output(type(OfferingMetadataResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailOfferingsOfferingIdProgress: t.procedure
    .input(type({ userEmail: 'string.email', offeringId: 'string' }))
    .output(
      type({
        'completion?': 'string',
        'email?': 'string',
        'firstName?': 'string',
        'id?': 'string',
        'lastName?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailPermissionsPermissionName: t.procedure
    .input(type({ userEmail: 'string.email', permissionName: "'builder' | 'manager'" }))
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailProgress: t.procedure
    .input(type({ userEmail: 'string.email' }))
    .output(LearnerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserEmailSuspend: t.procedure
    .input(type({ userEmail: 'string.email', 'suspended?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserEmailTransfer: t.procedure
    .input(
      type({
        userEmail: 'string.email',
        'fromOfferingId?': 'string',
        'sendInvite?': 'boolean',
        'toOfferingId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
