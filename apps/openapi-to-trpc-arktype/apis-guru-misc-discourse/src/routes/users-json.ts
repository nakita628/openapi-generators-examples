import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const usersJsonRouter = t.router({
  postUsersJson: t.procedure
    .input(
      type({
        'active?': type('boolean').describe(
          'This param requires an api key in the request header\nor it will be ignored',
        ),
        'approved?': 'boolean',
        email: 'string',
        'external_ids?': type({}),
        name: 'string',
        password: 'string',
        'user_fields[1]?': 'boolean',
        username: 'string',
        '+': 'reject',
      }),
    )
    .output(
      type({
        active: 'boolean',
        message: 'string',
        success: 'boolean',
        'user_id?': 'number.integer',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
