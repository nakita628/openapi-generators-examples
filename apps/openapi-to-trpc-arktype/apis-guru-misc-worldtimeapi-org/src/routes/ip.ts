import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DateTimeJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const ipRouter = t.router({
  getIp: t.procedure.output(DateTimeJsonResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIpIpv4: t.procedure
    .input(type({ ipv4: 'string' }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpIpv4Txt: t.procedure.input(type({ ipv4: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
