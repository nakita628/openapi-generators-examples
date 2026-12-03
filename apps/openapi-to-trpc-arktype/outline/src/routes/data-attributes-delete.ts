import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const dataAttributesDeleteRouter = t.router({
  postDataAttributesDelete: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
