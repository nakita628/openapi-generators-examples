import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(type({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoute: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
