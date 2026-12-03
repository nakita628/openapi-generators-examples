import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const aboutRouter = t.router({
  getAboutReleaseNotes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAboutVersion: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
