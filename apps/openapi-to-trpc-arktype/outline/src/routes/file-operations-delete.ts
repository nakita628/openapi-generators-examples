import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const fileOperationsDeleteRouter = t.router({
  postFileOperationsDelete: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the file operation.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
