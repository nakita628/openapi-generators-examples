import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ErrorSchema, SMSSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(type({ format: "'json' | 'xml'" }))
    .output(type(SMSSchema).or(ErrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
