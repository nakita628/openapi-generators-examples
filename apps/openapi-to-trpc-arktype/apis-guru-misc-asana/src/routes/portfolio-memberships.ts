import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PortfolioMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const portfolioMembershipsRouter = t.router({
  getPortfolioMemberships: t.procedure
    .input(
      type({
        'portfolio?': 'string',
        'workspace?': 'string',
        'user?': 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(PortfolioMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfolioMembershipsPortfolioMembershipGid: t.procedure
    .input(
      type({
        portfolio_membership_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
      }),
    )
    .output(type({ 'data?': PortfolioMembershipCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
