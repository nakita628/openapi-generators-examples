import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeprecatedPortfolioMembershipCompactSchema, NextPageSchema } from '../components'

const t = initTRPC.create()

export const portfolioMembershipsRouter = t.router({
  getPortfolioMemberships: t.procedure
    .input(
      type({
        'portfolio?': 'string',
        'workspace?': 'string',
        'user?': 'string',
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type(
          "'access_level' | 'offset' | 'path' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'uri' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(
      type({
        'data?': type(DeprecatedPortfolioMembershipCompactSchema).array(),
        'next_page?': NextPageSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfolioMembershipsPortfolioMembershipGid: t.procedure
    .input(
      type({
        portfolio_membership_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'access_level' | 'portfolio' | 'portfolio.name' | 'portfolio.resource_subtype' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': DeprecatedPortfolioMembershipCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
