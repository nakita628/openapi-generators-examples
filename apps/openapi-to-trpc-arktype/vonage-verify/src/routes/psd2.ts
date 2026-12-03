import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

const t = initTRPC.create()

export const psd2Router = t.router({
  postPsd2Format: t.procedure
    .input(type({ format: "'json' | 'xml'" }))
    .output(type(RequestResponseSchema).or(RequestErrorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
