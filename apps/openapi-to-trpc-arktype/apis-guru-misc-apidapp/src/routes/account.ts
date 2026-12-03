import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsAccount: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountId: t.procedure
    .input(type({ id: 'string' }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAccountId: t.procedure
    .input(type({ id: 'string' }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
