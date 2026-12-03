import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NameSearchSchema, UserOutputSchema, UserSchema, UserSearchSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserId: t.procedure
    .input(
      type({
        userId: 'string',
        email: type('string').describe('The email address of the user, this must be unique.'),
        'password?': type('string').describe(
          'The password of the user if using password based login - this will never be returned. This can be left out of subsequent requests (updates) and will be enriched back into the user structure.',
        ),
        'status?': type("'active'").describe('The status of the user, if they are active.'),
        'firstName?': type('string').describe('The first name of the user'),
        'lastName?': type('string').describe('The last name of the user'),
        'forceResetPassword?': type('boolean').describe(
          'If set to true forces the user to reset their password on first login.',
        ),
        'builder?': type({
          'global?': type('boolean').describe(
            'If set to true the user will be able to build any app in the system.',
          ),
        }).describe(
          'Describes if the user is a builder user or not. This field can only be set on a business or enterprise license.',
        ),
        'admin?': type({
          'global?': type('boolean').describe(
            'If set to true the user will be able to administrate the system.',
          ),
        }).describe(
          'Describes if the user is an admin user or not. This field can only be set on a business or enterprise license.',
        ),
        'roles?': type({
          '[string]': type('string').describe(
            'A map of app ID (production app ID, minus the _dev component) to a role ID, e.g. ADMIN.',
          ),
        }).describe(
          'Contains the roles of the user per app (assuming they are not a builder user). This field can only be set on a business or enterprise license.',
        ),
        'userGroups?': type(type('string').and(/^gr_/))
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe(
            "The IDs of the user's groups. Find group IDs using GET /workspaces/{workspaceId}/groups or the Copy group ID button in Settings > People > Groups. Requires a global admin and the user groups and expanded public API features. On update, replaces memberships; omit to preserve them or provide an empty array to remove all memberships. SCIM-managed memberships cannot be added or removed. New users without group assignments receive the default group, if configured.",
          ),
      }),
    )
    .output(UserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSearch: t.procedure
    .input(NameSearchSchema)
    .output(UserSearchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
