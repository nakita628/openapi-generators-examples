import { initTRPC, TRPCError } from '@trpc/server'
import { SummarizedTaskViewSchema } from '../components'

const t = initTRPC.create()

export const dumpsRouter = t.router({
  postDumps: t.procedure.output(SummarizedTaskViewSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
