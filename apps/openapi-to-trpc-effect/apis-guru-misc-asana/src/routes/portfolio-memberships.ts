import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PortfolioMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const portfolioMembershipsRouter = t.router({
  getPortfolioMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          user: Schema.optionalKey(Schema.String),
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(PortfolioMembershipCompactSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortfolioMembershipsPortfolioMembershipGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          portfolio_membership_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(PortfolioMembershipCompactSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
