import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const intakeRouter = t.router({
  postIntakeV2Events: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntakeV2RumEvents: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntakeV3RumEvents: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
