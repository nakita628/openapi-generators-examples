import { t, type UnwrapSchema } from 'elysia'

export const AuditModel = {
  getOrganizationAuditLogsParams: t.Object({ organizationId: t.String() }),
  getOrganizationAuditLogsQuery: t.Object({
    page: t.Optional(t.Number({ minimum: 1, default: 1 })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 200, default: 100 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    nextToken: t.Optional(t.String()),
  }),
} as const

export type AuditModel = { [k in keyof typeof AuditModel]: UnwrapSchema<(typeof AuditModel)[k]> }
