import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrganizationDomainsSchema } from '../components'

const t = initTRPC.create()

export const organizationDomainsRouter = t.router({
  getOrganizationDomains: t.procedure
    .input(
      type({
        'organization_id?': 'string',
        'verified?': "'true' | 'false'",
        'enrollment_mode?': type(
          "'manual_invitation' | 'automatic_invitation' | 'automatic_suggestion' | 'enterprise_sso' | '-manual_invitation' | '-automatic_invitation' | '-automatic_suggestion' | '-enterprise_sso'",
        ).array(),
        'query?': 'string',
        'domains?': 'string[]',
        'order_by?': 'string',
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
      }),
    )
    .output(OrganizationDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
