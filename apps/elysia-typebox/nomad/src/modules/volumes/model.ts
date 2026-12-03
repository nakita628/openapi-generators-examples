import { t, type UnwrapSchema } from 'elysia'
import { CSIVolumeListStubSchema } from '../../components/schemas'

export const VolumesModel = {
  GetVolumesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
    node_id: t.Optional(t.String()),
    plugin_id: t.Optional(t.String()),
    type: t.Optional(t.String()),
  }),
  GetVolumesHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetVolumesResponse200: t.Array(CSIVolumeListStubSchema),
  PostVolumeQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostVolumeHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  GetExternalVolumesQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
    plugin_id: t.Optional(t.String()),
  }),
  GetExternalVolumesHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  GetSnapshotsQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    wait: t.Optional(t.String()),
    stale: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    next_token: t.Optional(t.String()),
    plugin_id: t.Optional(t.String()),
  }),
  GetSnapshotsHeaders: t.Object({
    index: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'x-nomad-token': t.Optional(t.String()),
  }),
  PostSnapshotQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
  }),
  PostSnapshotHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
  DeleteSnapshotQuery: t.Object({
    region: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    idempotency_token: t.Optional(t.String()),
    plugin_id: t.Optional(t.String()),
    snapshot_id: t.Optional(t.String()),
  }),
  DeleteSnapshotHeaders: t.Object({ 'x-nomad-token': t.Optional(t.String()) }),
} as const

export type VolumesModel = {
  [k in keyof typeof VolumesModel]: UnwrapSchema<(typeof VolumesModel)[k]>
}
