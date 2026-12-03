import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../components'

const t = initTRPC.create()

export const controlRouter = t.router({
  postControlFormat: t.procedure
    .input(type({ format: "'json' | 'xml'" }))
    .output(type(ControlResponseSchema).or(ControlErrorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
