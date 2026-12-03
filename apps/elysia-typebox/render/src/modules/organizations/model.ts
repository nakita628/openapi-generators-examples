import { t, type UnwrapSchema } from 'elysia'
import { AuditLogWithCursorSchema } from '../../components/schemas'

export const OrganizationsModel = {
  listOrganizationAuditLogsParams: t.Object({ orgId: t.String() }),
  listOrganizationAuditLogsQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2023-01-01T00:00:00Z' })),
    endTime: t.Optional(t.Date({ example: '2023-12-31T23:59:59Z' })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listOrganizationAuditLogsResponse200: t.Array(AuditLogWithCursorSchema),
} as const

export type OrganizationsModel = {
  [k in keyof typeof OrganizationsModel]: UnwrapSchema<(typeof OrganizationsModel)[k]>
}
