import { t, type UnwrapSchema } from 'elysia'

export const DashboardsProjectidModel = {
  ListDashboardsQuery: t.Object({
    projectId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListDashboardsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DashboardsProjectidModel = {
  [k in keyof typeof DashboardsProjectidModel]: UnwrapSchema<(typeof DashboardsProjectidModel)[k]>
}
