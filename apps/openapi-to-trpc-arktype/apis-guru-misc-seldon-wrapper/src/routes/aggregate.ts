import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SeldonMessageListSchema, SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const aggregateRouter = t.router({
  getAggregate: t.procedure
    .input(type({ body: SeldonMessageListSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAggregate: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
