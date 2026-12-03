import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersInitiatePasswordResetUserIdFirstTimeReset: t.procedure
    .input(type({ userId: UserIdSchema, firstTimeReset: "'0' | '1'" }))
    .output(type({ 'saved?': 'boolean', 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTotpDeleteUserId: t.procedure
    .input(type({ userId: UserIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
