import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const singleTypeSingleExampleRouter = t.router({
  getSingleTypeSingleExample: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
