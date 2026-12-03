import { initTRPC, TRPCError } from '@trpc/server'
import { GetApplicationResponseSchema, ResponseSchema, UpdateAppRequestSchema } from '../components'

const t = initTRPC.create()

export const appRouter = t.router({
  getApp: t.procedure.output(GetApplicationResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApp: t.procedure
    .input(UpdateAppRequestSchema)
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
