import { t, type UnwrapSchema } from 'elysia'

export const SnapshotsModel = {
  getAllSnapshotsQuery: t.Object({
    page: t.Optional(t.Number({ minimum: 1, default: 1 })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 200, default: 100 })),
    name: t.Optional(t.String({ example: 'abc123' })),
    sort: t.Optional(
      t.UnionEnum(['name', 'state', 'lastUsedAt', 'createdAt'], { default: 'lastUsedAt' }),
    ),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getAllSnapshotsHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  createSnapshotHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getSnapshotParams: t.Object({ id: t.String() }),
  getSnapshotHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  removeSnapshotParams: t.Object({ id: t.String() }),
  removeSnapshotHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getSnapshotBuildLogsParams: t.Object({ id: t.String() }),
  getSnapshotBuildLogsQuery: t.Object({ follow: t.Optional(t.Boolean()) }),
  getSnapshotBuildLogsHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  getSnapshotBuildLogsUrlParams: t.Object({ id: t.String() }),
  getSnapshotBuildLogsUrlHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  activateSnapshotParams: t.Object({ id: t.String() }),
  activateSnapshotHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
  deactivateSnapshotParams: t.Object({ id: t.String() }),
  deactivateSnapshotHeaders: t.Object({ 'x-daytona-organization-id': t.Optional(t.String()) }),
} as const

export type SnapshotsModel = {
  [k in keyof typeof SnapshotsModel]: UnwrapSchema<(typeof SnapshotsModel)[k]>
}
