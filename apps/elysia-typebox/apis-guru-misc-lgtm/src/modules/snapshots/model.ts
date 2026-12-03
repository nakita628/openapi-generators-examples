import { t, type UnwrapSchema } from 'elysia'

export const SnapshotsModel = {
  uploadPartParams: t.Object({ 'session-id': t.String() }),
  uploadPartBody: t.Uint8Array(),
  completeUploadParams: t.Object({ 'session-id': t.String() }),
  abortUploadParams: t.Object({ 'session-id': t.String() }),
  getSnapshotParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  initSnapshotUploadParams: t.Object({
    'project-id': t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    language: t.String(),
  }),
  initSnapshotUploadQuery: t.Object({ commit: t.String(), date: t.Optional(t.Date()) }),
} as const

export type SnapshotsModel = {
  [k in keyof typeof SnapshotsModel]: UnwrapSchema<(typeof SnapshotsModel)[k]>
}
