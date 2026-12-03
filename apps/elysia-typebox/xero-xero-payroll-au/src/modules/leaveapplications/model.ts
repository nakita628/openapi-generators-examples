import { t, type UnwrapSchema } from 'elysia'
import { LeaveApplicationSchema } from '../../components/schemas'

export const LeaveapplicationsModel = {
  getLeaveApplicationsQuery: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getLeaveApplicationsHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  createLeaveApplicationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  createLeaveApplicationBody: t.Array(LeaveApplicationSchema),
  getLeaveApplicationsV2Query: t.Object({
    where: t.Optional(t.String()),
    order: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getLeaveApplicationsV2Headers: t.Object({
    'xero-tenant-id': t.String(),
    'if-modified-since': t.Optional(t.Date()),
  }),
  getLeaveApplicationParams: t.Object({
    LeaveApplicationID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    }),
  }),
  getLeaveApplicationHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateLeaveApplicationParams: t.Object({
    LeaveApplicationID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    }),
  }),
  updateLeaveApplicationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  updateLeaveApplicationBody: t.Array(LeaveApplicationSchema),
  approveLeaveApplicationParams: t.Object({
    LeaveApplicationID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    }),
  }),
  approveLeaveApplicationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  rejectLeaveApplicationParams: t.Object({
    LeaveApplicationID: t.String({
      format: 'uuid',
      example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c',
    }),
  }),
  rejectLeaveApplicationHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type LeaveapplicationsModel = {
  [k in keyof typeof LeaveapplicationsModel]: UnwrapSchema<(typeof LeaveapplicationsModel)[k]>
}
