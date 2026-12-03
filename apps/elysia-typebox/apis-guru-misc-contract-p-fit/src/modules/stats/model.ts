import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  get_usage_stats_resourceQuery: t.Object({
    inbox_id: t.Optional(t.String()),
    start_date: t.String({ default: '2023-01-31T13:36:39' }),
    end_date: t.String({ default: '2023-03-02T13:36:39' }),
    excel_output: t.Optional(t.Boolean({ default: false })),
  }),
  get_stats_resourceParams: t.Object({ inbox_id: t.String() }),
  get_stats_resourceQuery: t.Object({
    field_name: t.Optional(t.String()),
    start_date: t.Optional(t.Date({ default: null })),
    end_date: t.Optional(t.Date({ default: null })),
    version_name: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$' })),
  }),
  get_automation_blockers_statsParams: t.Object({ inbox_id: t.String() }),
  get_automation_blockers_statsQuery: t.Object({
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.252495' })),
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.252527' })),
    version_name: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$', default: 'predicted' })),
    include_detail: t.Optional(t.Boolean({ default: false })),
  }),
  post_blue_dots_resourceParams: t.Object({ inbox_id: t.String() }),
  post_blue_dots_resourceBody: t.Form({
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.250962' })),
    fields_to_exclude: t.Optional(t.String({ description: 'gross_amount,due_date', default: '' })),
    level: t.Optional(t.String({ description: 'possible values: file, field', default: 'file' })),
    option_level_fields: t.Optional(t.String({ description: 'invoice,receipt', default: '' })),
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.250933' })),
    version_name: t.Optional(
      t.String({
        pattern: '^[A-z0-9_-]+$',
        description: 'provide the version name to evaluate',
        default: 'submitted',
      }),
    ),
  }),
  get_evaluated_versionsParams: t.Object({ inbox_id: t.String() }),
  get_evaluated_versionsQuery: t.Object({
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.251355' })),
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.251385' })),
    filter_versions: t.Optional(t.Boolean({ default: false })),
    last_one_only: t.Optional(t.Boolean({ default: true })),
    version_name: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$' })),
  }),
  get_processing_statsParams: t.Object({ inbox_id: t.String() }),
  get_processing_statsQuery: t.Object({
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.251761' })),
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.251794' })),
    group_by: t.Optional(t.String({ default: 'pages' })),
  }),
  get_volume_statsParams: t.Object({ inbox_id: t.String() }),
  get_volume_statsQuery: t.Object({
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.252098' })),
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.252127' })),
    status: t.Optional(t.String({ default: 'to_review' })),
    user: t.Optional(t.String()),
  }),
  get_accuracy_resourceParams: t.Object({ inbox_id: t.String() }),
  get_accuracy_resourceQuery: t.Object({
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.250494' })),
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.250527' })),
    stp_files_only: t.Optional(t.Boolean({ default: false })),
    stp_fields_only: t.Optional(t.Boolean({ default: false })),
    version_name: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$' })),
    filter_by: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$' })),
  }),
  get_stp_resourceParams: t.Object({ inbox_id: t.String() }),
  get_stp_resourceQuery: t.Object({
    start_date: t.Optional(t.Date({ default: '2023-02-02T13:36:39.250021' })),
    end_date: t.Optional(t.Date({ default: '2023-03-02T13:36:39.250091' })),
    version_name: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$', default: 'predicted' })),
    filter_by: t.Optional(t.String({ pattern: '^[A-z0-9_-]+$' })),
  }),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
