import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListManagedDataIdentifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const managedDataIdentifiersRouter = t.router({
  postManagedDataIdentifiersList: t.procedure
    .input(type({ 'nextToken?': 'string' }))
    .output(ListManagedDataIdentifiersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
