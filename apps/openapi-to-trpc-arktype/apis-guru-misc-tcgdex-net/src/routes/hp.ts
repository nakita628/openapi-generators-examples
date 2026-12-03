import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const hpRouter = t.router({
  getHp: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHpHp: t.procedure
    .input(type({ hp: 'string' }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
