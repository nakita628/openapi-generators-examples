import { t, type UnwrapSchema } from 'elysia'

export const ActionGetdashboardModel = {
  GET_GetDashboardQuery: t.Object({
    DashboardName: t.String(),
    Action: t.Literal('GetDashboard'),
    Version: t.Literal('2010-08-01'),
  }),
  GET_GetDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetDashboardQuery: t.Object({
    Action: t.Literal('GetDashboard'),
    Version: t.Literal('2010-08-01'),
  }),
  POST_GetDashboardHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetdashboardModel = {
  [k in keyof typeof ActionGetdashboardModel]: UnwrapSchema<(typeof ActionGetdashboardModel)[k]>
}
