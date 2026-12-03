import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const checksumTxtRouter = t.router({
  getChecksumTxt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
