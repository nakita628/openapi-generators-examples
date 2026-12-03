import { t, type UnwrapSchema } from 'elysia'
import { SchemaChangeStatusSchema } from '../../components/schemas'

export const OperationsModel = {
  getSchemaChangesResponse200: t.Array(SchemaChangeStatusSchema),
  takeSnapshotQuery: t.Object({ snapshot_path: t.String() }),
} as const

export type OperationsModel = {
  [k in keyof typeof OperationsModel]: UnwrapSchema<(typeof OperationsModel)[k]>
}
