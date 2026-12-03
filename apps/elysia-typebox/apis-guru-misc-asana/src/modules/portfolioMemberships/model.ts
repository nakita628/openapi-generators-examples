import { t, type UnwrapSchema } from 'elysia'
import { PortfolioMembershipCompactSchema } from '../../components/schemas'

export const PortfolioMembershipsModel = {
  getPortfolioMembershipsQuery: t.Object({
    portfolio: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    user: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  getPortfolioMembershipsResponse200: t.Object({
    data: t.Optional(t.Array(PortfolioMembershipCompactSchema)),
  }),
  getPortfolioMembershipParams: t.Object({ portfolio_membership_gid: t.String() }),
  getPortfolioMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getPortfolioMembershipResponse200: t.Object({
    data: t.Optional(PortfolioMembershipCompactSchema),
  }),
} as const

export type PortfolioMembershipsModel = {
  [k in keyof typeof PortfolioMembershipsModel]: UnwrapSchema<(typeof PortfolioMembershipsModel)[k]>
}
