import { t, type UnwrapSchema } from 'elysia'
import {
  DeprecatedPortfolioMembershipCompactSchema,
  NextPageSchema,
} from '../../components/schemas'

export const PortfolioMembershipsModel = {
  getPortfolioMembershipsQuery: t.Object({
    portfolio: t.Optional(t.String()),
    workspace: t.Optional(t.String()),
    user: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    offset: t.Optional(t.String()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'access_level',
            'offset',
            'path',
            'portfolio',
            'portfolio.name',
            'portfolio.resource_subtype',
            'uri',
            'user',
            'user.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getPortfolioMembershipsResponse200: t.Object({
    data: t.Optional(t.Array(DeprecatedPortfolioMembershipCompactSchema)),
    next_page: t.Optional(NextPageSchema),
  }),
  getPortfolioMembershipParams: t.Object({ portfolio_membership_gid: t.String() }),
  getPortfolioMembershipQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'access_level',
            'portfolio',
            'portfolio.name',
            'portfolio.resource_subtype',
            'user',
            'user.name',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getPortfolioMembershipResponse200: t.Object({
    data: t.Optional(DeprecatedPortfolioMembershipCompactSchema),
  }),
} as const

export type PortfolioMembershipsModel = {
  [k in keyof typeof PortfolioMembershipsModel]: UnwrapSchema<(typeof PortfolioMembershipsModel)[k]>
}
