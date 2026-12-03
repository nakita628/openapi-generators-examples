import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { InviteSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersInviteRouter = t.router({
  postUsersInvite: t.procedure
    .input(
      type({
        invites: type(InviteSchema).array(),
        'suppressEmail?': type('boolean').describe(
          'If true, the invitation emails will not be sent to the invited users. Defaults to false.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({ 'sent?': type(InviteSchema).array(), 'users?': type(UserSchema).array() }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
