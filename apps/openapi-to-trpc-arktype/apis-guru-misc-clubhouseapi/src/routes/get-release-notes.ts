import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const getReleaseNotesRouter = t.router({
  postGetReleaseNotes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
