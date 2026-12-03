import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrganizationMembershipsSchema } from '../components'

const t = initTRPC.create()

export const organizationMembershipsRouter = t.router({
  getOrganizationMemberships: t.procedure
    .input(
      type({
        'order_by?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
