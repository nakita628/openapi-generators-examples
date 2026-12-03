import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionResponsePublicPermissionSetNoPagingSchema,
  CollectionResponsePublicSeatNoPagingSchema,
  CollectionResponsePublicTeamNoPagingSchema,
  CollectionResponsePublicUserForwardPagingSchema,
  PublicUserSchema,
  UserProvisionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsUsers202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponsePublicUserForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsUsers202609: t.procedure
    .input(UserProvisionRequestSchema)
    .output(PublicUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Roles: t.procedure
    .output(CollectionResponsePublicPermissionSetNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Seats: t.procedure
    .output(CollectionResponsePublicSeatNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Teams: t.procedure
    .output(CollectionResponsePublicTeamNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609UserId: t.procedure
    .input(type({ userId: 'string', 'idProperty?': "'EMAIL' | 'USER_ID'" }))
    .output(PublicUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsUsers202609UserId: t.procedure
    .input(
      type({
        userId: 'string',
        'idProperty?': "'EMAIL' | 'USER_ID'",
        'firstName?': type('string').describe('The first name of the user. It is a string value.'),
        'lastName?': type('string').describe('The last name of the user. It is a string value.'),
        'primaryTeamId?': type('string').describe(
          "The identifier for the user's primary team. It is a string value.",
        ),
        'roleId?': type('string').describe(
          "The identifier for the user's role. It is a string value.",
        ),
        'seatNames?': type('string[]').describe(
          'An array of seat names associated with the user. Each item in the array is a string.',
        ),
        'secondaryTeamIds?': type('string[]').describe(
          "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
        ),
      }),
    )
    .output(PublicUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsUsers202609UserId: t.procedure
    .input(type({ userId: 'string', 'idProperty?': "'EMAIL' | 'USER_ID'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
