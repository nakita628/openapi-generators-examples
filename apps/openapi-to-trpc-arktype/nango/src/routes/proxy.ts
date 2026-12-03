import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const proxyRouter = t.router({
  getProxyAnyPath: t.procedure
    .input(type({ anyPath: 'string', $ANY_QUERY_PARAMS: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProxyAnyPath: t.procedure
    .input(type({ anyPath: 'string', '$ANY_BODY_PARAMS?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProxyAnyPath: t.procedure
    .input(type({ anyPath: 'string', '$ANY_BODY_PARAMS?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProxyAnyPath: t.procedure
    .input(type({ anyPath: 'string', $ANY_QUERY_PARAMS: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProxyAnyPath: t.procedure
    .input(type({ anyPath: 'string', '$ANY_BODY_PARAMS?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
