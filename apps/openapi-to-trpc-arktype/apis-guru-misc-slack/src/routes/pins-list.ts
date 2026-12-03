import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  getPinsList: t.procedure
    .input(type({ token: 'string', channel: 'string' }))
    .output(type('unknown').describe('Schema for successful response from pins.list method'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
