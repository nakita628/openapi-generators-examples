import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CheckErrorResponseSchema, CheckResponseSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheckFormat: t.procedure
    .input(type({ format: "'json' | 'xml'" }))
    .output(type(CheckResponseSchema).or(CheckErrorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
