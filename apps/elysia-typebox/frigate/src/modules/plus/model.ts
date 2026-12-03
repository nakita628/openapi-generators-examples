import { t, type UnwrapSchema } from 'elysia'

export const PlusModel = {
  plusModels_plus_models_getQuery: t.Object({
    filterByCurrentModelDetector: t.Optional(
      t.Boolean({ title: 'Filterbycurrentmodeldetector', default: false }),
    ),
  }),
  plusModels_plus_models_getResponse200: t.Unknown(),
  validate_plus_key_plus_validate_postResponse200: t.Unknown(),
  submit_recording_snapshot_to_plus__camera_name__plus__frame_time__postParams: t.Object({
    camera_name: t.String({ title: 'Camera Name' }),
    frame_time: t.String({ title: 'Frame Time' }),
  }),
  submit_recording_snapshot_to_plus__camera_name__plus__frame_time__postResponse200: t.Unknown(),
} as const

export type PlusModel = { [k in keyof typeof PlusModel]: UnwrapSchema<(typeof PlusModel)[k]> }
