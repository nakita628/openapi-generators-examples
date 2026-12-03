import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const validateEntityRouter = t.router({
  postValidateEntity: t.procedure
    .input(type({ location: 'string', entity: type({ '[string]': 'unknown' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
