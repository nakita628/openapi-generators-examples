import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UserInviteSchema } from '../components'

const t = initTRPC.create()

export const userInvitesRouter = t.router({
  getUserInvitesUserInviteId: t.procedure
    .input(type({ userInviteId: 'string' }))
    .output(UserInviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserInvitesUserInviteId: t.procedure
    .input(type({ userInviteId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserInvitesUserInviteIdResend: t.procedure
    .input(type({ userInviteId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
