import { t, type UnwrapSchema } from 'elysia'
import { MaintenanceWindowSchema, PaginationSchema } from '../../components/schemas'

export const MaintenanceWindowsModel = {
  listMaintenanceWindowsQuery: t.Object({
    query: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    total: t.Optional(t.Boolean({ default: false })),
    'team_ids[]': t.Optional(t.Array(t.String(), { uniqueItems: true })),
    'service_ids[]': t.Optional(t.Array(t.String())),
    'include[]': t.Optional(t.UnionEnum(['teams', 'services', 'users'], { default: undefined })),
    filter: t.Optional(
      t.UnionEnum(['past', 'future', 'ongoing', 'open', 'all'], { default: undefined }),
    ),
  }),
  listMaintenanceWindowsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listMaintenanceWindowsResponse200: t.Intersect([
    PaginationSchema,
    t.Object({ maintenance_windows: t.Array(MaintenanceWindowSchema) }),
  ]),
  listMaintenanceWindowsResponse400: t.Unknown(),
  listMaintenanceWindowsResponse401: t.Unknown(),
  listMaintenanceWindowsResponse403: t.Unknown(),
  listMaintenanceWindowsResponse429: t.Unknown(),
  createMaintenanceWindowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
    from: t.String({ format: 'email' }),
  }),
  createMaintenanceWindowBody: t.Object({ maintenance_window: MaintenanceWindowSchema }),
  createMaintenanceWindowResponse201: t.Object({ maintenance_window: MaintenanceWindowSchema }),
  createMaintenanceWindowResponse400: t.Unknown(),
  createMaintenanceWindowResponse401: t.Unknown(),
  createMaintenanceWindowResponse403: t.Unknown(),
  createMaintenanceWindowResponse429: t.Unknown(),
  getMaintenanceWindowParams: t.Object({ id: t.String() }),
  getMaintenanceWindowQuery: t.Object({
    'include[]': t.Optional(t.UnionEnum(['teams', 'services', 'users'], { default: undefined })),
  }),
  getMaintenanceWindowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getMaintenanceWindowResponse200: t.Object({ maintenance_window: MaintenanceWindowSchema }),
  getMaintenanceWindowResponse401: t.Unknown(),
  getMaintenanceWindowResponse403: t.Unknown(),
  getMaintenanceWindowResponse404: t.Unknown(),
  getMaintenanceWindowResponse429: t.Unknown(),
  updateMaintenanceWindowParams: t.Object({ id: t.String() }),
  updateMaintenanceWindowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  updateMaintenanceWindowBody: t.Object({ maintenance_window: MaintenanceWindowSchema }),
  updateMaintenanceWindowResponse200: t.Object({ maintenance_window: MaintenanceWindowSchema }),
  updateMaintenanceWindowResponse400: t.Unknown(),
  updateMaintenanceWindowResponse401: t.Unknown(),
  updateMaintenanceWindowResponse403: t.Unknown(),
  updateMaintenanceWindowResponse404: t.Unknown(),
  updateMaintenanceWindowResponse429: t.Unknown(),
  deleteMaintenanceWindowParams: t.Object({ id: t.String() }),
  deleteMaintenanceWindowHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteMaintenanceWindowResponse401: t.Unknown(),
  deleteMaintenanceWindowResponse403: t.Unknown(),
  deleteMaintenanceWindowResponse404: t.Unknown(),
  deleteMaintenanceWindowResponse429: t.Unknown(),
} as const

export type MaintenanceWindowsModel = {
  [k in keyof typeof MaintenanceWindowsModel]: UnwrapSchema<(typeof MaintenanceWindowsModel)[k]>
}
