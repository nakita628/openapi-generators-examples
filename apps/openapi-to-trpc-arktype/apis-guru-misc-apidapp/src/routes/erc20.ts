import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const erc20Router = t.router({
  getErc20: t.procedure.output(EmptySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postErc20: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsErc20: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getErc20Address: t.procedure
    .input(type({ address: 'string' }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postErc20Address: t.procedure
    .input(type({ address: 'string' }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsErc20Address: t.procedure
    .input(type({ address: 'string' }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
