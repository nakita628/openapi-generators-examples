import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from '../components'

const t = initTRPC.create()

export const businessUnitsRouter = t.router({
  getBusinessUnitsPublic202609BusinessUnitsUserUserId: t.procedure
    .input(type({ userId: 'string', 'name?': 'string[]', 'properties?': 'string[]' }))
    .output(CollectionResponsePublicBusinessUnitNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
