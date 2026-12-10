import { t, type UnwrapSchema } from 'elysia'

export const ExportModel = {
  exportSnapshotQuery: t.Object({ serviceIds: t.Array(t.String()) }),
  exportSnapshotResponse200: t.File(),
} as const

export type ExportModel = { [k in keyof typeof ExportModel]: UnwrapSchema<(typeof ExportModel)[k]> }
