import { t, type UnwrapSchema } from 'elysia'

export const ActionPutdashboardModel = {
  GET_PutDashboardQuery: t.Object({
    DashboardName: t.String(),
    DashboardBody: t.String(),
    Action: t.Literal('PutDashboard'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_PutDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutDashboardQuery: t.Object({
    Action: t.Literal('PutDashboard'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_PutDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutdashboardModel = {
  [k in keyof typeof ActionPutdashboardModel]: UnwrapSchema<(typeof ActionPutdashboardModel)[k]>
}
