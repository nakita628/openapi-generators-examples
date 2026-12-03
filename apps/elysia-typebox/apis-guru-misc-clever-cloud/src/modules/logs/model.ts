import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  putLogsDrainsByDrainIdParams: t.Object({ drainId: t.String() }),
  getLogsLogsChunkedByAppIdParams: t.Object({ appId: t.String() }),
  getLogsLogsChunkedByAppIdQuery: t.Object({ download: t.Optional(t.Boolean()) }),
  getLogsLogsSocketByAppIdParams: t.Object({ appId: t.String() }),
  getLogsLogsSocketByAppIdQuery: t.Object({
    since: t.Optional(t.Date()),
    filter: t.Optional(t.String()),
    deployment_id: t.Optional(t.String()),
  }),
  getLogsByAppIdParams: t.Object({ appId: t.String() }),
  getLogsByAppIdQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    after: t.Optional(t.Date()),
    before: t.Optional(t.Date()),
    filter: t.Optional(t.String()),
    deployment_id: t.Optional(t.String()),
  }),
  getLogsByAppIdDrainsParams: t.Object({ appId: t.String() }),
  postLogsByAppIdDrainsParams: t.Object({ appId: t.String() }),
  getLogsByAppIdDrainsIdOrUrlParams: t.Object({ appId: t.String() }),
  deleteLogsByAppIdDrainsIdOrUrlParams: t.Object({ appId: t.String() }),
  getLogsByAppIdSseParams: t.Object({ appId: t.String() }),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
