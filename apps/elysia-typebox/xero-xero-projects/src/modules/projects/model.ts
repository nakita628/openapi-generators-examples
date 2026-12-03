import { t, type UnwrapSchema } from 'elysia'

export const ProjectsModel = {
  getProjectsQuery: t.Object({
    projectIds: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    contactID: t.Optional(t.String({ format: 'uuid' })),
    states: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 500, example: 100, default: 50 })),
  }),
  getProjectsHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createProjectHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getProjectHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  updateProjectHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  patchProjectParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  patchProjectHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getTasksParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getTasksQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    taskIds: t.Optional(t.String()),
    chargeType: t.Optional(
      t.UnionEnum(['TIME', 'FIXED', 'NON_CHARGEABLE'], {
        description:
          'Can be `TIME`, `FIXED` or `NON_CHARGEABLE`, defines how the task will be charged. Use `TIME` when you want to charge per hour and `FIXED` to charge as a fixed amount. If the task will not be charged use `NON_CHARGEABLE`.',
        default: undefined,
      }),
    ),
  }),
  getTasksHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTaskParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  createTaskHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getTaskParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    taskId: t.String({ format: 'uuid' }),
  }),
  getTaskHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateTaskParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    taskId: t.String({ format: 'uuid' }),
  }),
  updateTaskHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteTaskParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    taskId: t.String({ format: 'uuid' }),
  }),
  deleteTaskHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getTimeEntriesParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  getTimeEntriesQuery: t.Object({
    userId: t.Optional(t.String({ format: 'uuid' })),
    taskId: t.Optional(t.String({ format: 'uuid' })),
    invoiceId: t.Optional(t.String({ format: 'uuid' })),
    contactId: t.Optional(t.String({ format: 'uuid' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
    states: t.Optional(t.Array(t.String())),
    isChargeable: t.Optional(t.Boolean()),
    dateAfterUtc: t.Optional(t.Date()),
    dateBeforeUtc: t.Optional(t.Date()),
  }),
  getTimeEntriesHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  createTimeEntryParams: t.Object({ projectId: t.String({ format: 'uuid' }) }),
  createTimeEntryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getTimeEntryParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    timeEntryId: t.String({ format: 'uuid' }),
  }),
  getTimeEntryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateTimeEntryParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    timeEntryId: t.String({ format: 'uuid' }),
  }),
  updateTimeEntryHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteTimeEntryParams: t.Object({
    projectId: t.String({ format: 'uuid' }),
    timeEntryId: t.String({ format: 'uuid' }),
  }),
  deleteTimeEntryHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type ProjectsModel = {
  [k in keyof typeof ProjectsModel]: UnwrapSchema<(typeof ProjectsModel)[k]>
}
