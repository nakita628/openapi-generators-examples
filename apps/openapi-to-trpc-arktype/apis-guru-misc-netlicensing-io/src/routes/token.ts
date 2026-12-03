import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure.output(type(NetlicensingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToken: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokenTokenNumber: t.procedure
    .input(type({ tokenNumber: 'string' }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokenTokenNumber: t.procedure
    .input(type({ tokenNumber: 'string' }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
