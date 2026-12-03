import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRoute: t.procedure
    .input(type({ 'intranet?': '0 | 1' }))
    .output(IMAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRouteBatch: t.procedure
    .input(type({ 'intranet?': '0 | 1', body: 'string[]' }))
    .output(type(BatchIMAddressResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
