import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrganizationInvitationsWithPublicOrganizationDataSchema } from '../components'

const t = initTRPC.create()

export const organizationInvitationsRouter = t.router({
  getOrganizationInvitations: t.procedure
    .input(
      type({
        'order_by?': 'string',
        'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
        'query?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationInvitationsWithPublicOrganizationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
