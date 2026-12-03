import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FreeBetSchema } from '../components'

const t = initTRPC.create()

export const freebetsRouter = t.router({
  getFreebets: t.procedure
    .input(type({ 'fields?': 'string[]', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(FreeBetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
