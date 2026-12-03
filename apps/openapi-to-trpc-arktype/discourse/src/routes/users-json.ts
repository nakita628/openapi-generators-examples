import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      type({
        name: 'string',
        email: 'string',
        password: 'string',
        username: 'string',
        'active?': type('boolean').describe(
          'This param requires an admin api key in the request\nheader or it will be ignored',
        ),
        'approved?': 'boolean',
        'user_fields?': type({ '1?': 'boolean', '+': 'delete' }),
        'external_ids?': type({}),
        '+': 'reject',
      }),
    )
    .output(
      type({
        success: 'boolean',
        active: 'boolean',
        message: 'string',
        'user_id?': 'number.integer',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
