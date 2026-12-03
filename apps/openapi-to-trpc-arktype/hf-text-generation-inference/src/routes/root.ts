import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CompatGenerateRequestSchema, GenerateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(CompatGenerateRequestSchema)
    .output(type(GenerateResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
