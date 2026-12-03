import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IdSchema, InviteJoinResponseSchema, InviteResponseSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  getInvitesTarget: t.procedure
    .input(type({ target: IdSchema }))
    .output(InviteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesTarget: t.procedure
    .input(type({ target: IdSchema }))
    .output(InviteJoinResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesTarget: t.procedure.input(type({ target: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
