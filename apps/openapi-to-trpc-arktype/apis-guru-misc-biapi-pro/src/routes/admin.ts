import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminJwt: t.procedure
    .output(type({ jwt_token: 'unknown', payload: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
