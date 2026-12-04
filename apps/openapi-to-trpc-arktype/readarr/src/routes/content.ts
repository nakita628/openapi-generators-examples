import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contentRouter = t.router({
  getContentPath: t.procedure
    .input(type({ path: type('string').and(/^(?!\/*api\/).*/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
