import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const fileOperationsRedirectRouter = t.router({
  postFileOperationsRedirect: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
