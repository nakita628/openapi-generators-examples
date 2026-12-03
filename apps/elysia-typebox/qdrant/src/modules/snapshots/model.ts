import { t, type UnwrapSchema } from 'elysia'
import { SnapshotDescriptionSchema, UsageSchema } from '../../components/schemas'

export const SnapshotsModel = {
  list_full_snapshotsResponse200: t.Object({
    usage: t.Optional(t.Union([UsageSchema, t.Unknown()], { default: null })),
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Array(SnapshotDescriptionSchema)),
  }),
  create_full_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  create_full_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(SnapshotDescriptionSchema),
  }),
  create_full_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
  get_full_snapshotParams: t.Object({ snapshot_name: t.String() }),
  delete_full_snapshotParams: t.Object({ snapshot_name: t.String() }),
  delete_full_snapshotQuery: t.Object({ wait: t.Optional(t.Boolean()) }),
  delete_full_snapshotResponse200: t.Object({
    time: t.Optional(
      t.Number({
        format: 'float',
        example: 0.002,
        description: 'Time spent to process this request',
      }),
    ),
    status: t.Optional(t.String({ example: 'ok' })),
    result: t.Optional(t.Boolean()),
  }),
  delete_full_snapshotResponse202: t.Object({
    time: t.Optional(
      t.Number({ format: 'float', description: 'Time spent to process this request' }),
    ),
    status: t.Optional(t.String()),
  }),
} as const

export type SnapshotsModel = {
  [k in keyof typeof SnapshotsModel]: UnwrapSchema<(typeof SnapshotsModel)[k]>
}
