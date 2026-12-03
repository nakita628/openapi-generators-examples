import { t, type UnwrapSchema } from 'elysia'

export const ExportModel = {
  export_recording_export__camera_name__start__start_time__end__end_time__postParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    start_time: t.Number({ title: 'Start Time' }),
    end_time: t.Number({ title: 'End Time' }),
  }),
  export_rename_export__event_id__rename_patchParams: t.Object({
    camera_name: t.String({ title: 'Event Id' }),
  }),
  export_recording_custom_export_custom__camera_name__start__start_time__end__end_time__postParams:
    t.Object({
      camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
      start_time: t.Number({ title: 'Start Time' }),
      end_time: t.Number({ title: 'End Time' }),
    }),
} as const

export type ExportModel = { [k in keyof typeof ExportModel]: UnwrapSchema<(typeof ExportModel)[k]> }
