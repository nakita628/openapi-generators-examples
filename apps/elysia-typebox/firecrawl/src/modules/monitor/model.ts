import { t, type UnwrapSchema } from 'elysia'

export const MonitorModel = {
  listMonitorsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getMonitorParams: t.Object({ monitorId: t.String({ format: 'uuid' }) }),
  deleteMonitorParams: t.Object({ monitorId: t.String({ format: 'uuid' }) }),
  updateMonitorParams: t.Object({ monitorId: t.String({ format: 'uuid' }) }),
  runMonitorParams: t.Object({ monitorId: t.String({ format: 'uuid' }) }),
  listMonitorChecksParams: t.Object({ monitorId: t.String({ format: 'uuid' }) }),
  listMonitorChecksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    status: t.Optional(
      t.UnionEnum(
        [
          'queued',
          'running',
          'completed',
          'failed',
          'partial',
          'skipped_overlap',
          'skipped_no_credits',
        ],
        { default: undefined },
      ),
    ),
  }),
  getMonitorCheckParams: t.Object({
    monitorId: t.String({ format: 'uuid' }),
    checkId: t.String({ format: 'uuid' }),
  }),
  getMonitorCheckQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
    skip: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    status: t.Optional(
      t.UnionEnum(['same', 'new', 'changed', 'removed', 'error'], { default: undefined }),
    ),
  }),
} as const

export type MonitorModel = {
  [k in keyof typeof MonitorModel]: UnwrapSchema<(typeof MonitorModel)[k]>
}
