import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SeldonMessageSchema } from '../components'

const t = initTRPC.create()

export const transformInputRouter = t.router({
  getTransformInput: t.procedure
    .input(type({ json: SeldonMessageSchema }))
    .output(SeldonMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformInput: t.procedure.output(SeldonMessageSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
