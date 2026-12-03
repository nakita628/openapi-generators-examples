import { t, type UnwrapSchema } from 'elysia'

export const ActionListdashboardsModel = {
  GET_ListDashboardsQuery: t.Object({
    DashboardNamePrefix: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListDashboards'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_ListDashboardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListDashboardsQuery: t.Object({
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListDashboards'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_ListDashboardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListdashboardsModel = {
  [k in keyof typeof ActionListdashboardsModel]: UnwrapSchema<(typeof ActionListdashboardsModel)[k]>
}
