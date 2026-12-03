import { initTRPC, TRPCError } from '@trpc/server'
import { EmployersSearchRequestSchema, EmployersSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const employersRouter = t.router({
  postEmployersSearch: t.procedure
    .input(EmployersSearchRequestSchema)
    .output(EmployersSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
