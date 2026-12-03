import { t, type UnwrapSchema } from 'elysia'

export const SnapshotJpgModel = {
  label_snapshot__camera_name___label__snapshot_jpg_getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    label: t.String({ title: 'Label' }),
  }),
  label_snapshot__camera_name___label__snapshot_jpg_getResponse200: t.Unknown(),
} as const

export type SnapshotJpgModel = {
  [k in keyof typeof SnapshotJpgModel]: UnwrapSchema<(typeof SnapshotJpgModel)[k]>
}
