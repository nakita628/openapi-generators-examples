import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesCreateRouter = t.router({
  postSharesCreate: t.procedure
    .input(type('unknown | unknown'))
    .output(type({ 'data?': ShareSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
