import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRouter = t.router({
  postUsersUpdate: t.procedure
    .input(
      type({
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'language?': 'string',
        'avatarUrl?': 'string.url',
        'preferences?': type({
          'sidebarSectionOrder?': type("'starred' | 'shared' | 'collections'")
            .array()
            .describe(
              'The order in which the top-level sections appear in the sidebar of the app UI.',
            ),
        }).describe(
          'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
        ),
      }),
    )
    .output(type({ 'data?': UserSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
